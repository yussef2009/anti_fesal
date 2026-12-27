import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  BadgeCheck,
  Banknote,
  Heart,
  LayoutGrid,
  List,
  MapPin,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { apiFetch } from '@/lib/api';
import type { Item } from '@/lib/types';
import { ALEXANDRIA_DISTRICTS, CATEGORIES, cn, STORAGE_KEYS } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ProductCardSkeleton } from '@/components/ui/Skeleton';
import { ProductCard } from './ProductCard';
import { ProductDetailDialog } from './ProductDetailDialog';
import { ReserveDialog } from './ReserveDialog';
import { AiCompareDrawer } from './AiCompareDrawer';

type SortOption = 'newest' | 'price_asc' | 'price_desc' | 'grade_best';
type ViewMode = 'grid' | 'list';

const GRADE_RANK: Record<string, number> = { A: 1, B: 2, C: 3, D: 4 };

function parseReserveHashId(hash: string): string | null {
  if (!hash.startsWith('#reserve')) return null;
  const queryPart = hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : '';
  const params = new URLSearchParams(queryPart);
  return params.get('id');
}

export function ShowroomPage() {
  const {
    t,
    selectedDistrict,
    setSelectedDistrict,
    isFavorite,
    toggleFavorite,
    favorites,
  } = useApp();

  const [category, setCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.viewMode);
    return saved === 'list' ? 'list' : 'grid';
  });

  const [detailItem, setDetailItem] = useState<Item | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [reserveItem, setReserveItem] = useState<Item | null>(null);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [botOpen, setBotOpen] = useState(false);
  const [botItem, setBotItem] = useState<Item | null>(null);

  const handleViewMode = (mode: ViewMode) => {
    setViewMode(mode);
    localStorage.setItem(STORAGE_KEYS.viewMode, mode);
  };

  const { data: items = [], isLoading } = useQuery<Item[]>({
    queryKey: ['items', category, selectedDistrict],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (category !== 'All') params.set('category', category);
      if (selectedDistrict !== 'All') params.set('district', selectedDistrict);
      const qs = params.toString();
      return apiFetch<Item[]>(`/api/items${qs ? `?${qs}` : ''}`);
    },
  });

  // Support opening ProductDetailDialog via #reserve?id=... URL hash
  useEffect(() => {
    let cancelled = false;

    const openFromHash = async () => {
      const targetId = parseReserveHashId(window.location.hash);
      if (!targetId) return;

      const localMatch = items.find((it) => it.item_id === targetId);
      if (localMatch) {
        if (!cancelled) {
          setDetailItem(localMatch);
          setDetailOpen(true);
        }
        return;
      }

      try {
        const fetched = await apiFetch<Item>(`/api/items/${encodeURIComponent(targetId)}`);
        if (!cancelled && fetched) {
          setDetailItem(fetched);
          setDetailOpen(true);
        }
      } catch {
        // Ignore invalid/not-found hash item
      }
    };

    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => {
      cancelled = true;
      window.removeEventListener('hashchange', openFromHash);
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = items.filter((it) => {
      if (favoritesOnly && !isFavorite(it.item_id)) return false;
      if (q) {
        const haystack = [it.title, it.brand_model, it.category, it.district, it.description]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === 'price_asc') return (a.resale_price || 0) - (b.resale_price || 0);
      if (sortBy === 'price_desc') return (b.resale_price || 0) - (a.resale_price || 0);
      if (sortBy === 'grade_best') {
        const ra = GRADE_RANK[(a.grade || 'D').toUpperCase()] ?? 9;
        const rb = GRADE_RANK[(b.grade || 'D').toUpperCase()] ?? 9;
        return ra - rb;
      }
      const ta = a.created_at ? new Date(a.created_at).getTime() : 0;
      const tb = b.created_at ? new Date(b.created_at).getTime() : 0;
      return tb - ta;
    });

    return sorted;
  }, [items, favoritesOnly, isFavorite, searchQuery, sortBy]);

  const categoryOptions = ['All', ...CATEGORIES] as const;

  const handleOpenDetail = (item: Item) => {
    setDetailItem(item);
    setDetailOpen(true);
  };

  const handleOpenReserve = (item: Item) => {
    setReserveItem(item);
    setReserveOpen(true);
  };

  const handleAskBot = (item: Item) => {
    setBotItem(item);
    setBotOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-border-subtle bg-gradient-to-br from-surface via-surface to-crimson/5 p-6 md:p-8 shadow-sm">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-crimson/10 px-3 py-1 text-xs font-bold text-crimson">
            <Sparkles className="h-3.5 w-3.5" />
            {t.hero.eyebrow}
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink leading-tight">
            {t.hero.title}
          </h1>
          <p className="text-sm md:text-base text-muted leading-relaxed">{t.hero.subtitle}</p>
        </div>

        {/* 3 Trust Badges */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex items-start gap-3 rounded-2xl border border-border-subtle bg-surface/80 p-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-crimson/10 text-crimson">
              <BadgeCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-ink">{t.hero.badgeAiTitle}</div>
              <div className="text-[11px] text-muted">{t.hero.badgeAiSub}</div>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-border-subtle bg-surface/80 p-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Tag className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-ink">{t.hero.badgeFixedTitle}</div>
              <div className="text-[11px] text-muted">{t.hero.badgeFixedSub}</div>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-border-subtle bg-surface/80 p-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Banknote className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-ink">{t.hero.badgeCashTitle}</div>
              <div className="text-[11px] text-muted">{t.hero.badgeCashSub}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-4 shadow-xs space-y-3.5">
        {/* Top Row: Search + District + Sort + View Mode */}
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.header.searchLabel}
              className="h-10 w-full rounded-xl border border-border-strong bg-subtle/40 ps-10 pe-3 text-sm text-ink focus:border-crimson focus:bg-surface focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* 9 Alexandria Districts Selector */}
            <div className="relative flex items-center">
              <MapPin className="pointer-events-none absolute start-3 h-4 w-4 text-crimson" />
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                aria-label={t.showroom.districtGroupAria}
                className="h-10 rounded-xl border border-border-strong bg-surface ps-9 pe-3 text-xs font-semibold text-ink focus:border-crimson focus:outline-none"
              >
                <option value="All">{t.allDistricts}</option>
                {ALEXANDRIA_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {t.districts[dist] || dist}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label={t.showroom.sortLabel}
              className="h-10 rounded-xl border border-border-strong bg-surface px-3 text-xs font-semibold text-ink focus:border-crimson focus:outline-none"
            >
              <option value="newest">{t.showroom.sortNewest}</option>
              <option value="price_asc">{t.showroom.sortPriceAsc}</option>
              <option value="price_desc">{t.showroom.sortPriceDesc}</option>
              <option value="grade_best">{t.showroom.sortGradeBest}</option>
            </select>

            {/* Favorites Toggle */}
            <Button
              type="button"
              variant={favoritesOnly ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFavoritesOnly((prev) => !prev)}
              aria-pressed={favoritesOnly}
              className="h-10 px-3"
            >
              <Heart className={cn('h-4 w-4', favoritesOnly && 'fill-current')} />
              <span>{t.showroom.favoritesOnly}</span>
              {favorites.length > 0 && (
                <span className="rounded-full bg-black/15 px-1.5 py-0.5 text-[10px]">
                  {favorites.length}
                </span>
              )}
            </Button>

            {/* Grid/List View Toggle */}
            <div
              role="group"
              aria-label={t.showroom.viewModeAria}
              className="inline-flex h-10 items-center rounded-xl border border-border-strong bg-subtle/50 p-1"
            >
              <button
                type="button"
                onClick={() => handleViewMode('grid')}
                aria-label={t.showroom.viewGrid}
                aria-pressed={viewMode === 'grid'}
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer',
                  viewMode === 'grid' ? 'bg-surface text-crimson shadow-xs' : 'text-muted hover:text-ink'
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleViewMode('list')}
                aria-label={t.showroom.viewList}
                aria-pressed={viewMode === 'list'}
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer',
                  viewMode === 'list' ? 'bg-surface text-crimson shadow-xs' : 'text-muted hover:text-ink'
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div
          role="group"
          aria-label={t.showroom.categoryGroupAria}
          className="flex flex-wrap items-center justify-between gap-3 pt-1"
        >
          <div className="flex flex-wrap items-center gap-2">
            {categoryOptions.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer',
                    active
                      ? 'bg-crimson text-white shadow-xs'
                      : 'bg-subtle text-muted hover:bg-border-subtle hover:text-ink'
                  )}
                >
                  {t.chips[cat] || cat}
                </button>
              );
            })}
          </div>

          {!isLoading && (
            <span className="text-xs font-medium text-muted">
              {t.showroom.feedStats(filteredItems.length)}
            </span>
          )}
        </div>
      </section>

      {/* Listings Grid / List */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border-strong bg-surface p-10 text-center space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-crimson/10 text-crimson">
            <Search className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-extrabold text-ink">{t.showroom.emptyTitle}</h2>
          <p className="max-w-md text-sm text-muted">{t.showroom.emptySub}</p>
          <Link to="/sell">
            <Button variant="primary" size="md" className="mt-2">
              {t.showroom.emptyBtn}
            </Button>
          </Link>
        </div>
      ) : (
        <div
          className={cn(
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
              : 'flex flex-col gap-4'
          )}
        >
          {filteredItems.map((item) => (
            <ProductCard
              key={item.item_id}
              item={item}
              viewMode={viewMode}
              isFavorite={isFavorite(item.item_id)}
              onToggleFavorite={toggleFavorite}
              onOpenDetail={handleOpenDetail}
              onReserve={handleOpenReserve}
              onAskBot={handleAskBot}
            />
          ))}
        </div>
      )}

      {/* Dialogs & Floating AI Compare Drawer */}
      <ProductDetailDialog
        item={detailItem}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        isFavorite={detailItem ? isFavorite(detailItem.item_id) : false}
        onToggleFavorite={toggleFavorite}
        onReserve={handleOpenReserve}
        onAskBot={handleAskBot}
      />

      <ReserveDialog
        item={reserveItem}
        open={reserveOpen}
        onOpenChange={setReserveOpen}
      />

      <AiCompareDrawer
        open={botOpen}
        onOpenChange={setBotOpen}
        activeItem={botItem}
        onReserveItem={handleOpenReserve}
      />
    </div>
  );
}
