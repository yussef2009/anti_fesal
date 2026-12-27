import { useEffect, useState } from 'react';
import {
  CheckSquare,
  Heart,
  MapPin,
  MessageSquare,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Square,
  Store,
} from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import type { Item } from '@/lib/types';
import {
  cn,
  FALLBACK_SVG_URI,
  formatEGP,
  GRADE_MULTIPLIERS,
  resolveItemImages,
  safeParseJSON,
  STORAGE_KEYS,
} from '@/lib/utils';
import { GradeBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/Dialog';

export interface ProductDetailDialogProps {
  item: Item | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isFavorite: boolean;
  onToggleFavorite: (itemId: string) => void;
  onReserve: (item: Item) => void;
  onAskBot: (item: Item) => void;
}

const GRADE_KEYS = ['A', 'B', 'C', 'D'] as const;

export function ProductDetailDialog({
  item,
  open,
  onOpenChange,
  isFavorite,
  onToggleFavorite,
  onReserve,
  onAskBot,
}: ProductDetailDialogProps) {
  const { t, lang } = useApp();
  const [activePhoto, setActivePhoto] = useState(0);
  const [checkedSteps, setCheckedSteps] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    setActivePhoto(0);
    if (!item) return;
    const saved = safeParseJSON<boolean[]>(
      localStorage.getItem(`${STORAGE_KEYS.checklistPrefix}${item.item_id}`),
      [false, false, false]
    );
    setCheckedSteps(Array.isArray(saved) && saved.length === 3 ? saved : [false, false, false]);
  }, [item?.item_id]);

  if (!item) return null;

  const images = resolveItemImages(item);
  const currentImg = images[activePhoto] || images[0];
  const confidence =
    item.confidence_score <= 1
      ? Math.round(item.confidence_score * 100)
      : Math.round(item.confidence_score || 0);
  const defects = Array.isArray(item.defects) ? item.defects.filter(Boolean) : [];
  const districtLabel = t.districts[item.district] || item.district;

  const currentGrade = (item.grade || 'B').toUpperCase();
  const currentMultiplier = GRADE_MULTIPLIERS[currentGrade] || 0.8;
  const impliedBasePrice = (item.resale_price || 0) / currentMultiplier;

  const statusUpper = (item.status || '').toUpperCase();
  const isUnavailable = statusUpper === 'SOLD' || statusUpper === 'DISPATCHED' || statusUpper === 'RESERVED';

  const checklistLabels = [t.tracking.chk1, t.tracking.chk2, t.tracking.chk3];

  const toggleCheck = (idx: number) => {
    const next = checkedSteps.map((val, i) => (i === idx ? !val : val));
    setCheckedSteps(next);
    localStorage.setItem(`${STORAGE_KEYS.checklistPrefix}${item.item_id}`, JSON.stringify(next));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <GradeBadge grade={item.grade} />
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.pdp.verifiedAi}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-subtle px-2.5 py-0.5 text-xs font-medium text-muted">
              <MapPin className="h-3.5 w-3.5 text-crimson" />
              {districtLabel}
            </span>
          </div>
          <DialogTitle className="text-xl">{item.title}</DialogTitle>
          <DialogDescription>
            {item.brand_model ? `${item.brand_model} • ` : ''}
            {t.chips[item.category] || item.category} • #{item.item_id}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left: Photo Gallery */}
          <div className="space-y-2.5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border-subtle bg-subtle">
              <img
                src={currentImg}
                alt={item.title}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src !== FALLBACK_SVG_URI) img.src = FALLBACK_SVG_URI;
                }}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => onToggleFavorite(item.item_id)}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                className={cn(
                  'absolute top-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 shadow-sm backdrop-blur-xs cursor-pointer transition-colors',
                  isFavorite ? 'text-crimson' : 'text-muted hover:text-crimson'
                )}
              >
                <Heart className={cn('h-4 w-4', isFavorite && 'fill-current')} />
              </button>
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => setActivePhoto(idx)}
                    className={cn(
                      'h-14 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer',
                      activePhoto === idx
                        ? 'border-crimson ring-2 ring-crimson/20'
                        : 'border-border-subtle opacity-70 hover:opacity-100'
                    )}
                  >
                    <img
                      src={src}
                      alt={`${item.title} ${idx + 1}`}
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.src !== FALLBACK_SVG_URI) img.src = FALLBACK_SVG_URI;
                      }}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Seller Trust Card */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-subtle/60 p-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-crimson/10 text-crimson">
                  <Store className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-ink">{t.pdp.sellerVerifiedName}</div>
                  <div className="text-[11px] text-muted">
                    {item.seller_tier ? `${item.seller_tier} • ` : ''}
                    {t.pdp.locationLabel} {districtLabel}
                  </div>
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                {t.pdp.verifiedSellerPill}
              </span>
            </div>
          </div>

          {/* Right: Specs, Fair Price Matrix, Checklist */}
          <div className="space-y-4">
            {/* Fixed Price Box */}
            <div className="rounded-xl border border-crimson/25 bg-crimson/5 p-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-2xl font-extrabold text-crimson">
                  {formatEGP(item.resale_price, lang)}
                </span>
                <span className="rounded-full bg-crimson/10 px-2.5 py-0.5 text-xs font-bold text-crimson">
                  {t.pdp.benchmarkFairTag}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">{t.fixedPriceTag}</p>
            </div>

            {/* Attributes */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl border border-border-subtle bg-subtle/50 p-2.5">
                <div className="text-muted">{t.pdp.attrGrade}</div>
                <div className="mt-0.5 font-bold text-ink">Grade {currentGrade}</div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-subtle/50 p-2.5">
                <div className="text-muted">{t.pdp.attrConfidence}</div>
                <div className="mt-0.5 flex items-center gap-1 font-bold text-ink">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  {confidence}%
                </div>
              </div>
            </div>

            {/* Description & Defects */}
            {item.description && (
              <p className="text-xs leading-relaxed text-muted">{item.description}</p>
            )}
            <div className="rounded-xl border border-border-subtle p-2.5 text-xs">
              <span className="font-semibold text-ink">{t.specsDefects} </span>
              {defects.length === 0 ? (
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                  {t.showroom.cleanDefect}
                </span>
              ) : (
                <span className="text-amber-700 dark:text-amber-400">{defects.join(' • ')}</span>
              )}
            </div>

            {/* Fair Price Matrix Bar (Grade A..D) */}
            <div className="space-y-2 rounded-xl border border-border-subtle p-3">
              <div className="text-xs font-bold text-ink">{t.pdp.benchmarkTitle}</div>
              <div className="grid grid-cols-4 gap-1.5">
                {GRADE_KEYS.map((g) => {
                  const mult = GRADE_MULTIPLIERS[g];
                  const tierPrice = Math.round(impliedBasePrice * mult);
                  const isActive = g === currentGrade;
                  return (
                    <div
                      key={g}
                      className={cn(
                        'rounded-lg border p-2 text-center transition-colors',
                        isActive
                          ? 'border-crimson bg-crimson/10 text-crimson'
                          : 'border-border-subtle bg-subtle/50 text-muted'
                      )}
                    >
                      <div className="text-[11px] font-bold">Grade {g}</div>
                      <div className="mt-0.5 text-[11px] font-semibold truncate">
                        {formatEGP(tierPrice, lang)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Buyer Inspection Checklist */}
            <div className="space-y-2 rounded-xl border border-border-subtle p-3">
              <div className="text-xs font-bold text-ink">{t.tracking.checklistTitle}</div>
              <div className="space-y-1.5">
                {checklistLabels.map((label, idx) => {
                  const checked = checkedSteps[idx] ?? false;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      className="flex w-full items-start gap-2 rounded-lg p-1.5 text-start text-xs transition-colors hover:bg-subtle cursor-pointer"
                    >
                      {checked ? (
                        <CheckSquare className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      ) : (
                        <Square className="h-4 w-4 shrink-0 text-muted mt-0.5" />
                      )}
                      <span className={cn(checked ? 'line-through text-muted' : 'text-ink')}>
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 border-t border-border-subtle pt-4">
          <Button
            variant="outline"
            onClick={() => {
              onOpenChange(false);
              onAskBot(item);
            }}
          >
            <MessageSquare className="h-4 w-4" />
            {t.askBotBtn}
          </Button>
          <Button
            variant="primary"
            disabled={isUnavailable}
            onClick={() => {
              onOpenChange(false);
              onReserve(item);
            }}
          >
            <ShoppingBag className="h-4 w-4" />
            {t.reserveBtn}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
