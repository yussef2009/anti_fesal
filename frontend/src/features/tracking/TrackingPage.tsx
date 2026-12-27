import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { apiFetch, ApiError } from '@/lib/api';
import type { LiveTrackingData, TrackingResponse } from '@/lib/types';
import {
  FALLBACK_SVG_URI,
  STORAGE_KEYS,
  cn,
  formatEGP,
  formatNum,
  resolveItemImages,
  safeParseJSON,
} from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { GradeBadge, StatusPill } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { LiveRouteMap } from './LiveRouteMap';

const DELIVERY_STAGES = [
  { key: 'ORDER_PLACED', aliases: ['ORDER_PLACED'], ar: 'تم تأكيد الحجز', en: 'Order Placed' },
  {
    key: 'CAPTAIN_ASSIGNED',
    aliases: ['CAPTAIN_ASSIGNED', 'DRIVER_ASSIGNED'],
    ar: 'تعيين الكابتن',
    en: 'Captain Assigned',
  },
  { key: 'PICKED_UP', aliases: ['PICKED_UP'], ar: 'تم الاستلام والكاش', en: 'Picked Up' },
  {
    key: 'OUT_FOR_INSPECTION',
    aliases: ['OUT_FOR_INSPECTION', 'OUT_FOR_DELIVERY'],
    ar: 'في الطريق للمعاينة',
    en: 'Out for Inspection',
  },
  {
    key: 'DELIVERED_SETTLED',
    aliases: ['DELIVERED_SETTLED', 'COMPLETED'],
    ar: 'تمت المعاينة والدفع',
    en: 'Delivered & Settled',
  },
] as const;

type ExtendedDispatch = NonNullable<TrackingResponse['dispatch']> & {
  id?: string;
  current_step?: string;
  delivery_district?: string;
};

type ExtendedLiveData = LiveTrackingData & {
  current_step?: string;
  step_message?: string;
  pickup_district?: string;
  delivery_district?: string;
};

function resolveStageIndex(stage?: string): number {
  const normalized = (stage || 'ORDER_PLACED').toUpperCase();
  const idx = DELIVERY_STAGES.findIndex((s) =>
    (s.aliases as readonly string[]).includes(normalized)
  );
  return idx >= 0 ? idx : 0;
}

export function TrackingPage() {
  const { t, lang, showToast } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q')?.trim() || '';

  const [inputValue, setInputValue] = useState(initialQuery);
  const [activeQuery, setActiveQuery] = useState(initialQuery);

  useEffect(() => {
    const qParam = searchParams.get('q')?.trim() || '';
    if (qParam && qParam !== activeQuery) {
      setInputValue(qParam);
      setActiveQuery(qParam);
    }
  }, [searchParams, activeQuery]);

  const {
    data: trackData,
    isLoading: isTrackLoading,
    isError: isTrackError,
    error: trackError,
  } = useQuery({
    queryKey: ['track', activeQuery],
    queryFn: () => apiFetch<TrackingResponse>(`/api/track/${encodeURIComponent(activeQuery)}`),
    enabled: Boolean(activeQuery),
    retry: false,
  });

  const dispatch = trackData?.dispatch as ExtendedDispatch | undefined;
  const dispatchId = dispatch?.dispatch_id || dispatch?.id || '';

  const {
    data: liveDataRaw,
    isFetching: isLiveFetching,
    refetch: refetchLive,
  } = useQuery({
    queryKey: ['live-tracking', dispatchId],
    queryFn: () =>
      apiFetch<ExtendedLiveData>(`/api/dispatches/${encodeURIComponent(dispatchId)}/live-tracking`),
    enabled: Boolean(dispatchId),
    refetchInterval: 8000,
  });

  const liveData = liveDataRaw as ExtendedLiveData | undefined;

  const checklistStorageKey = `${STORAGE_KEYS.checklistPrefix}${
    trackData?.deal?.deal_id || dispatchId || trackData?.item?.item_id || activeQuery || 'default'
  }`;

  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setCheckedMap(
      safeParseJSON<Record<string, boolean>>(localStorage.getItem(checklistStorageKey), {})
    );
  }, [checklistStorageKey]);

  const toggleCheck = (id: string) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      localStorage.setItem(checklistStorageKey, JSON.stringify(next));
      return next;
    });
  };

  const checklistItems = useMemo(
    () => [
      { id: 'chk1', label: t.tracking.chk1 },
      { id: 'chk2', label: t.tracking.chk2 },
      { id: 'chk3', label: t.tracking.chk3 },
    ],
    [t]
  );

  const completedCount = checklistItems.filter((c) => checkedMap[c.id]).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) {
      showToast(t.tracking.waitSub, 'info');
      return;
    }
    setActiveQuery(trimmed);
    setSearchParams({ q: trimmed });
  };

  const currentStage =
    liveData?.current_step ||
    liveData?.stage ||
    dispatch?.delivery_stage ||
    dispatch?.current_step ||
    trackData?.deal?.status ||
    'ORDER_PLACED';
  const activeStageIndex = resolveStageIndex(currentStage);

  const driverName =
    liveData?.driver?.name ||
    dispatch?.driver_name ||
    (lang === 'en' ? 'Pending Assignment' : 'جاري التعيين');
  const driverPhone = liveData?.driver?.phone || dispatch?.driver_phone || '';
  const whatsappDigits = driverPhone.replace(/[^0-9]/g, '');
  const whatsappNumber = whatsappDigits.startsWith('0') ? `2${whatsappDigits}` : whatsappDigits;

  const inspectionDistrict =
    liveData?.delivery_district ||
    trackData?.deal?.delivery_district ||
    dispatch?.delivery_district ||
    dispatch?.district ||
    trackData?.item?.district ||
    'Alexandria';

  const inspectionAddress =
    liveData?.dropoff?.address ||
    trackData?.deal?.delivery_address ||
    dispatch?.delivery_address ||
    dispatch?.pickup_address ||
    inspectionDistrict;

  const cashAmount =
    trackData?.deal?.resale_price ??
    dispatch?.resale_price ??
    trackData?.item?.resale_price ??
    dispatch?.cash_payout ??
    0;

  const itemImages = trackData?.item ? resolveItemImages(trackData.item) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-8">
      {/* Header & Search */}
      <section className="rounded-3xl border border-border-subtle bg-surface p-6 md:p-8 shadow-sm space-y-5">
        <div className="space-y-2 max-w-3xl">
          <h1 className="text-2xl md:text-3xl font-extrabold text-ink">{t.tracking.pageTitle}</h1>
          <p className="text-sm md:text-base text-muted">{t.tracking.pageSubtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <label className="sr-only" htmlFor="track-query-input">
            {t.tracking.inputLabel}
          </label>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 -translate-y-1/2 h-4 w-4 text-muted" />
            <input
              id="track-query-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t.tracking.inputPlaceholder}
              className="h-11 w-full rounded-xl border border-border-strong bg-canvas ps-10 pe-4 text-sm text-ink placeholder:text-tertiary focus:border-crimson focus:outline-none"
            />
          </div>
          <Button type="submit" size="lg" className="shrink-0">
            {t.tracking.submitBtn}
          </Button>
        </form>
      </section>

      {/* Waiting State */}
      {!activeQuery && (
        <section className="rounded-3xl border border-dashed border-border-strong bg-surface/70 p-10 text-center space-y-3">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-crimson-light text-crimson">
            <Truck className="h-7 w-7" />
          </div>
          <h2 className="text-lg font-bold text-ink">{t.tracking.waitTitle}</h2>
          <p className="text-sm text-muted max-w-md mx-auto">{t.tracking.waitSub}</p>
        </section>
      )}

      {/* Loading State */}
      {activeQuery && isTrackLoading && (
        <div className="space-y-6">
          <Skeleton className="h-32 w-full rounded-3xl" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Skeleton className="h-56 w-full rounded-3xl" />
            <Skeleton className="h-56 w-full rounded-3xl" />
          </div>
          <Skeleton className="h-80 w-full rounded-3xl" />
        </div>
      )}

      {/* Error State */}
      {activeQuery && isTrackError && (
        <section className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-center space-y-2">
          <p className="text-base font-bold text-red-600 dark:text-red-400">
            {trackError instanceof ApiError ? trackError.detail : 'Order not found'}
          </p>
          <p className="text-sm text-muted">{t.tracking.waitSub}</p>
        </section>
      )}

      {/* Active Tracking Content */}
      {activeQuery && trackData && !isTrackLoading && (
        <div className="space-y-6">
          {/* 5-Stage Delivery Road */}
          <section className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {trackData.deal?.deal_id && (
                  <span className="rounded-lg bg-subtle px-2.5 py-1 font-mono text-xs font-bold text-ink">
                    {trackData.deal.deal_id}
                  </span>
                )}
                {dispatchId && (
                  <span className="rounded-lg bg-subtle px-2.5 py-1 font-mono text-xs font-semibold text-muted">
                    {dispatchId}
                  </span>
                )}
                <StatusPill status={currentStage}>{DELIVERY_STAGES[activeStageIndex][lang]}</StatusPill>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {t.tracking.liveBadge}
              </span>
            </div>

            {liveData?.step_message && (
              <p className="text-sm font-medium text-ink bg-subtle/70 rounded-xl px-4 py-2.5">
                {liveData.step_message}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-2">
              {DELIVERY_STAGES.map((stage, idx) => {
                const isDone = idx < activeStageIndex;
                const isCurrent = idx === activeStageIndex;
                return (
                  <div
                    key={stage.key}
                    className={cn(
                      'relative flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 rounded-2xl border p-3 transition-colors',
                      isCurrent
                        ? 'border-crimson bg-crimson-light/40'
                        : isDone
                        ? 'border-emerald-500/30 bg-emerald-500/5'
                        : 'border-border-subtle bg-canvas/50 opacity-70'
                    )}
                  >
                    <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
                      {isCurrent && (
                        <motion.span
                          aria-hidden
                          className="absolute inset-0 rounded-full bg-crimson/30"
                          animate={{ scale: [1, 1.35, 1], opacity: [0.7, 0, 0.7] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      )}
                      <span
                        className={cn(
                          'relative flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold',
                          isCurrent
                            ? 'bg-crimson text-white'
                            : isDone
                            ? 'bg-emerald-600 text-white'
                            : 'bg-subtle text-muted'
                        )}
                      >
                        {isDone ? <CheckCircle2 className="h-4 w-4" /> : formatNum(idx + 1, lang)}
                      </span>
                    </div>
                    <span
                      className={cn(
                        'text-xs font-bold leading-snug',
                        isCurrent ? 'text-crimson' : isDone ? 'text-ink' : 'text-muted'
                      )}
                    >
                      {stage[lang]}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Driver Card & Reserved Item Card */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Driver Card */}
            <section className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-ink">{t.tracking.driverCardTitle}</h2>
                <Truck className="h-5 w-5 text-crimson" />
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-subtle/60 px-3.5 py-2.5">
                  <span className="font-bold text-ink">{driverName}</span>
                  {driverPhone && (
                    <span className="font-mono text-xs text-muted" dir="ltr">
                      {driverPhone}
                    </span>
                  )}
                </div>

                <div className="flex items-start justify-between gap-3 px-1">
                  <span className="text-muted">{t.tracking.districtLabel}</span>
                  <span className="font-semibold text-ink text-end">{inspectionDistrict}</span>
                </div>

                <div className="flex items-start justify-between gap-3 px-1">
                  <span className="text-muted">{t.tracking.addressLabel}</span>
                  <span className="font-semibold text-ink text-end">{inspectionAddress}</span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5">
                  <span className="font-medium text-emerald-700 dark:text-emerald-300">
                    {t.tracking.cashLabel}
                  </span>
                  <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-300">
                    {formatEGP(cashAmount, lang)}
                  </span>
                </div>
              </div>

              {driverPhone && (
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={`tel:${driverPhone}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-subtle px-4 py-2.5 text-xs font-bold text-ink hover:bg-border-subtle transition-colors"
                  >
                    <Phone className="h-4 w-4 text-crimson" />
                    {lang === 'en' ? 'Call Captain' : 'اتصال بالكابتن'}
                  </a>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              )}
            </section>

            {/* Reserved Item Card */}
            <section className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-ink">{t.tracking.itemCardTitle}</h2>
                <Package className="h-5 w-5 text-crimson" />
              </div>

              {trackData.item ? (
                <div className="flex flex-col sm:flex-row gap-4">
                  <img
                    src={itemImages[0]}
                    alt={trackData.item.title}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_SVG_URI;
                    }}
                    className="h-28 w-full sm:w-28 shrink-0 rounded-2xl object-cover border border-border-subtle bg-subtle"
                  />
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <GradeBadge grade={trackData.item.grade} />
                      <span className="rounded-full bg-subtle px-2.5 py-0.5 text-xs font-semibold text-muted">
                        {trackData.item.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-ink leading-snug">{trackData.item.title}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-muted">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{trackData.item.district}</span>
                    </div>
                    <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-lg font-extrabold text-crimson">
                        {formatEGP(trackData.item.resale_price, lang)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {t.tracking.fixedNote}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted">
                  {lang === 'en' ? 'Item details synced with dispatch.' : 'بيانات السلعة مربوطة مع الشحنة.'}
                </p>
              )}
            </section>
          </div>

          {/* Buyer Pre-Cash Inspection Checklist */}
          <section className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-crimson" />
                <div>
                  <h2 className="text-lg font-bold text-ink">{t.tracking.checklistTitle}</h2>
                  <p className="text-xs text-muted">{t.tracking.checklistSub}</p>
                </div>
              </div>
              <span className="rounded-full bg-subtle px-3 py-1 text-xs font-bold text-ink">
                {formatNum(completedCount, lang)} / {formatNum(checklistItems.length, lang)}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {checklistItems.map((item) => {
                const checked = Boolean(checkedMap[item.id]);
                return (
                  <label
                    key={item.id}
                    className={cn(
                      'flex items-start gap-3 rounded-2xl border p-3.5 text-sm cursor-pointer transition-colors select-none',
                      checked
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-ink'
                        : 'border-border-subtle bg-canvas/50 text-muted hover:bg-subtle'
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCheck(item.id)}
                      className="mt-0.5 h-4 w-4 accent-emerald-600 cursor-pointer"
                    />
                    <span className={cn('font-medium leading-snug', checked && 'line-through opacity-85')}>
                      {item.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Live Interactive Map */}
          <section className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-ink">{t.tracking.mapTitle}</h2>
                <p className="text-xs text-muted">{t.tracking.mapSub}</p>
              </div>
              <div className="flex items-center gap-2">
                {typeof liveData?.eta_minutes === 'number' && (
                  <span className="rounded-full bg-crimson-light px-3 py-1 text-xs font-bold text-crimson">
                    ETA: {formatNum(liveData.eta_minutes, lang)} {lang === 'en' ? 'min' : 'د'}
                  </span>
                )}
                {dispatchId && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void refetchLive()}
                    disabled={isLiveFetching}
                  >
                    <RefreshCw className={cn('h-3.5 w-3.5', isLiveFetching && 'animate-spin')} />
                    {t.tracking.refreshMap}
                  </Button>
                )}
              </div>
            </div>

            <LiveRouteMap
              liveData={liveData}
              pickupDistrict={dispatch?.district || trackData.item?.district}
              dropoffDistrict={inspectionDistrict}
            />
          </section>
        </div>
      )}
    </div>
  );
}
