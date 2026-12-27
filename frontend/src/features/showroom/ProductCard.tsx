import { Heart, MapPin, MessageSquare, ShieldAlert, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';
import { useApp } from '@/providers/AppProviders';
import type { Item } from '@/lib/types';
import { cn, FALLBACK_SVG_URI, formatEGP, resolveItemImages } from '@/lib/utils';
import { GradeBadge, StatusPill } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export interface ProductCardProps {
  item: Item;
  viewMode: 'grid' | 'list';
  isFavorite: boolean;
  onToggleFavorite: (itemId: string) => void;
  onOpenDetail: (item: Item) => void;
  onReserve: (item: Item) => void;
  onAskBot: (item: Item) => void;
}

function normalizeConfidence(score: number | undefined): number {
  if (typeof score !== 'number' || Number.isNaN(score)) return 0;
  return score <= 1 ? Math.round(score * 100) : Math.round(score);
}

export function ProductCard({
  item,
  viewMode,
  isFavorite,
  onToggleFavorite,
  onOpenDetail,
  onReserve,
  onAskBot,
}: ProductCardProps) {
  const { t, lang } = useApp();
  const reduce = useShouldReduceMotion();

  const images = resolveItemImages(item);
  const coverImg = images[0];
  const confidence = normalizeConfidence(item.confidence_score);
  const defects = Array.isArray(item.defects) ? item.defects.filter(Boolean) : [];
  const statusUpper = (item.status || '').toUpperCase();
  const isSold = statusUpper === 'SOLD';
  const isDispatched = statusUpper === 'DISPATCHED' || statusUpper === 'RESERVED';
  const isUnavailable = isSold || isDispatched;

  const districtLabel = t.districts[item.district] || item.district;

  return (
    <motion.article
      whileTap={reduce ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.14 }}
      onClick={() => onOpenDetail(item)}
      className={cn(
        'group relative cursor-pointer overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm transition-shadow hover:border-border-strong hover:shadow-md',
        viewMode === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col'
      )}
    >
      {/* Image */}
      <div
        className={cn(
          'relative shrink-0 overflow-hidden bg-subtle',
          viewMode === 'list' ? 'h-48 w-full sm:h-auto sm:w-56 md:w-64' : 'h-48 w-full'
        )}
      >
        <img
          src={coverImg}
          alt={item.title}
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            if (img.src !== FALLBACK_SVG_URI) {
              img.src = FALLBACK_SVG_URI;
            }
          }}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <GradeBadge grade={item.grade} className="shadow-sm" />
            {isSold && (
              <StatusPill status="REJECTED" className="bg-ink/85 text-surface shadow-sm">
                {t.showroom.soldBadge}
              </StatusPill>
            )}
            {isDispatched && (
              <StatusPill status="PENDING" className="bg-amber-500 text-white shadow-sm">
                {t.showroom.dispatchedBadge}
              </StatusPill>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(item.item_id);
            }}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            aria-pressed={isFavorite}
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-surface/90 backdrop-blur-xs shadow-sm transition-colors cursor-pointer',
              isFavorite ? 'text-crimson' : 'text-muted hover:text-crimson'
            )}
          >
            <Heart className={cn('h-4 w-4', isFavorite && 'fill-current')} />
          </button>
        </div>

        {/* Confidence Pill */}
        <div className="absolute bottom-2.5 start-2.5 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
          <Sparkles className="h-3 w-3 text-amber-400" />
          <span>
            {t.showroom.aiConfidence}: {confidence}%
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4 gap-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs text-muted">
            <span className="inline-flex items-center gap-1 font-medium">
              <MapPin className="h-3.5 w-3.5 text-crimson" />
              {districtLabel}
            </span>
            {item.brand_model && (
              <span className="truncate max-w-[140px] rounded-md bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink">
                {item.brand_model}
              </span>
            )}
          </div>

          <h3 className="line-clamp-2 text-base font-bold leading-snug text-ink group-hover:text-crimson transition-colors">
            {item.title}
          </h3>

          {/* Defects / Clean Badge */}
          <div className="flex flex-wrap items-center gap-1.5">
            {defects.length === 0 ? (
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                {t.showroom.cleanDefect}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <span className="line-clamp-1">{defects[0]}</span>
              </span>
            )}
          </div>
        </div>

        {/* Price + Actions */}
        <div className="space-y-3 border-t border-border-subtle pt-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="text-lg font-extrabold text-crimson">
                {formatEGP(item.resale_price, lang)}
              </div>
              <div className="text-[11px] font-medium text-muted">{t.fixedPriceTag}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              disabled={isUnavailable}
              onClick={(e) => {
                e.stopPropagation();
                onReserve(item);
              }}
              className="flex-1"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="truncate">{t.reserveBtn}</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onAskBot(item);
              }}
              title={t.askBotBtn}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.askBotBtn}</span>
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
