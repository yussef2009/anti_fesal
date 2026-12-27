import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Dialog as RadixDialog } from '@animate-ui/react/primitives/radix-ui';
import { scale, transition } from '@animate-ui/react/utils/motion';
import {
  Search,
  MapPin,
  Store,
  Truck,
  BarChart3,
  ShieldCheck,
  Sparkles,
  User,
  KeyRound,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import type { Item } from '@/lib/types';
import { ALEXANDRIA_DISTRICTS, formatEGP } from '@/lib/utils';
import { useApp } from '@/providers/AppProviders';

export function CommandPalette() {
  const { cmdOpen, setCmdOpen, t, lang, setSelectedDistrict, showToast } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const { data: items = [] } = useQuery({
    queryKey: ['items', 'cmd'],
    queryFn: async () => {
      const res = await apiFetch<{ items?: Item[] } | Item[]>('/api/items', { authScope: 'none' });
      return Array.isArray(res) ? res : res?.items || [];
    },
    enabled: cmdOpen,
    staleTime: 60_000,
  });

  useEffect(() => {
    if (!cmdOpen) setQuery('');
  }, [cmdOpen]);

  const q = query.trim().toLowerCase();

  const navActions = useMemo(
    () => [
      { id: 'showroom', label: t.nav.showroom, icon: Store, to: '/' },
      { id: 'sell', label: t.nav.sell, icon: Sparkles, to: '/sell' },
      { id: 'tracking', label: t.nav.tracking, icon: Truck, to: '/tracking' },
      { id: 'price-index', label: t.nav.priceIndex, icon: BarChart3, to: '/price-index' },
      { id: 'about', label: t.nav.about, icon: ShieldCheck, to: '/about' },
      { id: 'account', label: t.accountBtn, icon: User, to: '/account' },
      { id: 'captain', label: t.captain.gateTitle, icon: KeyRound, to: '/#delivery' },
      { id: 'admin', label: t.admin.gateTitle, icon: KeyRound, to: '/#admin' },
    ],
    [t]
  );

  const filteredNav = useMemo(
    () => navActions.filter((a) => !q || a.label.toLowerCase().includes(q) || a.id.includes(q)),
    [navActions, q]
  );

  const filteredDistricts = useMemo(
    () =>
      ALEXANDRIA_DISTRICTS.filter((d) => {
        const localized = t.districts[d] || d;
        return !q || d.toLowerCase().includes(q) || localized.toLowerCase().includes(q);
      }).slice(0, q ? 9 : 4),
    [t, q]
  );

  const filteredItems = useMemo(
    () =>
      items
        .filter(
          (item) =>
            !q ||
            item.title.toLowerCase().includes(q) ||
            (item.brand_model || '').toLowerCase().includes(q) ||
            item.district.toLowerCase().includes(q)
        )
        .slice(0, 6),
    [items, q]
  );

  const handleGo = (to: string) => {
    setCmdOpen(false);
    navigate(to);
  };

  const handleDistrict = (district: string) => {
    setSelectedDistrict(district);
    setCmdOpen(false);
    navigate('/');
    showToast(`${t.districts[district] || district}`, 'info');
  };

  const handleItem = (item: Item) => {
    setCmdOpen(false);
    navigate(`/#reserve?id=${encodeURIComponent(item.item_id)}`);
  };

  return (
    <RadixDialog.Root open={cmdOpen} onOpenChange={setCmdOpen}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay
          transition={transition.menu}
          exitTransition={transition.menu}
          className="fixed inset-0 z-[80] bg-black/45 backdrop-blur-[2px]"
        />
        <RadixDialog.Content
          transition={transition.menu}
          exitTransition={transition.menu}
          style={{ ['--scale-menu' as string]: scale.menu }}
          className="fixed top-[14%] left-1/2 z-[80] -translate-x-1/2 w-[calc(100vw-2rem)] max-w-xl overflow-hidden rounded-2xl border border-border-subtle bg-surface text-ink shadow-2xl focus:outline-none"
        >
          <RadixDialog.Title className="sr-only">Command Palette</RadixDialog.Title>
          <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
            <Search className="h-4 w-4 text-muted shrink-0" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.cmdPalettePlaceholder}
              className="w-full bg-transparent text-sm text-ink placeholder:text-tertiary focus:outline-none"
            />
            <kbd className="hidden sm:inline-flex items-center rounded-md border border-border-subtle bg-subtle px-1.5 py-0.5 text-[11px] font-mono-code text-muted">
              ESC
            </kbd>
          </div>

          <div className="max-h-[60dvh] overflow-y-auto p-2 space-y-3">
            {filteredItems.length > 0 && (
              <div>
                <div className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-tertiary">
                  {t.cmdGroupItems}
                </div>
                {filteredItems.map((item) => (
                  <button
                    key={item.item_id}
                    type="button"
                    onClick={() => handleItem(item)}
                    className="w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-start text-sm hover:bg-subtle transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold truncate">{item.title}</div>
                      <div className="text-xs text-muted">
                        {t.districts[item.district] || item.district} • Grade {item.grade}
                      </div>
                    </div>
                    <span className="shrink-0 font-bold text-crimson text-xs">
                      {formatEGP(item.resale_price, lang)}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {filteredNav.length > 0 && (
              <div>
                <div className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-tertiary">
                  {t.cmdGroupNav}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {filteredNav.map((action) => {
                    const Icon = action.icon;
                    return (
                      <button
                        key={action.id}
                        type="button"
                        onClick={() => handleGo(action.to)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-start text-sm font-medium hover:bg-subtle transition-colors cursor-pointer"
                      >
                        <Icon className="h-4 w-4 text-crimson shrink-0" />
                        <span className="truncate">{action.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {filteredDistricts.length > 0 && (
              <div>
                <div className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-tertiary">
                  {t.cmdGroupDistricts}
                </div>
                <div className="flex flex-wrap gap-1.5 px-2 py-1">
                  {filteredDistricts.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => handleDistrict(d)}
                      className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-subtle px-2.5 py-1 text-xs font-semibold hover:border-crimson hover:text-crimson transition-colors cursor-pointer"
                    >
                      <MapPin className="h-3 w-3" />
                      {t.districts[d] || d}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredItems.length === 0 && filteredNav.length === 0 && filteredDistricts.length === 0 && (
              <div className="py-8 text-center text-sm text-muted">{t.cmdPaletteEmpty}</div>
            )}
          </div>
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}
