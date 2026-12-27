import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  KeyRound,
  Lock,
  Navigation,
  RefreshCw,
  ShieldCheck,
  Truck,
  MapPin,
  ArrowRight,
  Radio,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { apiFetch } from '@/lib/api';
import type { Dispatch } from '@/lib/types';
import { STORAGE_KEYS, formatEGP, cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { StatusPill } from '@/components/ui/Badge';

const DELIVERY_STEPS = [
  'ORDER_PLACED',
  'DRIVER_ASSIGNED',
  'PICKED_UP',
  'OUT_FOR_DELIVERY',
  'DELIVERED_SETTLED',
] as const;

type DispatchRow = Dispatch & { current_step?: string };

export function CaptainPortalPage() {
  const { t, lang, showToast } = useApp();

  const [unlocked, setUnlocked] = useState<boolean>(() =>
    Boolean(sessionStorage.getItem(STORAGE_KEYS.captainToken))
  );
  const [pin, setPin] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [dispatches, setDispatches] = useState<DispatchRow[]>([]);
  const [loadingDispatches, setLoadingDispatches] = useState(false);
  const [steppingId, setSteppingId] = useState<string | null>(null);

  const [gpsActive, setGpsActive] = useState(false);
  const [lastCoords, setLastCoords] = useState<{ lat: number; lng: number; time: string } | null>(null);
  const watchIdRef = useRef<number | null>(null);

  const stopGpsWatch = useCallback(() => {
    if (watchIdRef.current !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setGpsActive(false);
  }, []);

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  const fetchDispatches = useCallback(async () => {
    setLoadingDispatches(true);
    try {
      const res = await apiFetch<DispatchRow[] | { dispatches?: DispatchRow[] }>('/api/dispatches', {
        authScope: 'captain',
      });
      const list = Array.isArray(res) ? res : res?.dispatches ?? [];
      setDispatches(list);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load dispatches';
      showToast(msg, 'error');
    } finally {
      setLoadingDispatches(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (unlocked) {
      void fetchDispatches();
    }
  }, [unlocked, fetchDispatches]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) return;
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await apiFetch<{ success: boolean; token: string }>('/api/auth/gate', {
        method: 'POST',
        authScope: 'none',
        body: JSON.stringify({ portal: 'captain', pin: pin.trim() }),
      });
      if (res?.token) {
        sessionStorage.setItem(STORAGE_KEYS.captainToken, res.token);
        setUnlocked(true);
        setPin('');
        showToast(t.captain.verifiedPill, 'success');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Invalid PIN';
      setAuthError(msg);
      showToast(msg, 'error');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLock = () => {
    stopGpsWatch();
    sessionStorage.removeItem(STORAGE_KEYS.captainToken);
    setUnlocked(false);
    setDispatches([]);
    showToast(t.captain.lockGate, 'info');
  };

  const toggleGpsBroadcast = () => {
    if (gpsActive) {
      stopGpsWatch();
      showToast(t.captain.gpsOff, 'info');
      return;
    }

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      showToast(
        lang === 'ar' ? 'المتصفح لا يدعم تحديد الموقع الجغرافي' : 'Geolocation is not supported in this browser',
        'error'
      );
      return;
    }

    setGpsActive(true);
    showToast(t.captain.gpsOn, 'success');

    watchIdRef.current = navigator.geolocation.watchPosition(
      async (pos) => {
        const { latitude, longitude, heading } = pos.coords;
        setLastCoords({
          lat: latitude,
          lng: longitude,
          time: new Date().toLocaleTimeString(),
        });
        try {
          await apiFetch('/api/driver/location', {
            method: 'POST',
            authScope: 'captain',
            body: JSON.stringify({
              driver_id: 'gate_captain',
              driver_name: lang === 'ar' ? 'كابتن الإسكندرية' : 'Alexandria Captain',
              lat: latitude,
              lng: longitude,
              heading: heading ?? 0,
              sharing_enabled: true,
            }),
          });
        } catch {
          // Keep watching silently on transient network errors
        }
      },
      (err) => {
        stopGpsWatch();
        showToast(err.message || 'GPS error', 'error');
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
    );
  };

  const getNextStep = (dispatch: DispatchRow): string | null => {
    const current = (dispatch.delivery_stage || dispatch.current_step || 'ORDER_PLACED').toUpperCase();
    const idx = DELIVERY_STEPS.indexOf(current as (typeof DELIVERY_STEPS)[number]);
    if (idx === -1) return 'DRIVER_ASSIGNED';
    if (idx >= DELIVERY_STEPS.length - 1) return null;
    return DELIVERY_STEPS[idx + 1];
  };

  const handleAdvanceStage = async (dispatch: DispatchRow) => {
    const nextStep = getNextStep(dispatch);
    if (!nextStep) return;

    setSteppingId(dispatch.dispatch_id);
    try {
      await apiFetch(`/api/dispatches/${encodeURIComponent(dispatch.dispatch_id)}/step`, {
        method: 'POST',
        authScope: 'captain',
        body: JSON.stringify({
          step: nextStep,
          driver_lat: lastCoords?.lat,
          driver_lng: lastCoords?.lng,
        }),
      });
      showToast(`${dispatch.dispatch_id} → ${nextStep}`, 'success');
      await fetchDispatches();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update stage';
      showToast(msg, 'error');
    } finally {
      setSteppingId(null);
    }
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-14">
        <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 shadow-md space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="h-14 w-14 rounded-2xl bg-crimson-light text-crimson flex items-center justify-center">
              <KeyRound className="h-7 w-7" />
            </div>
            <h1 className="text-xl font-extrabold text-ink">{t.captain.gateTitle}</h1>
            <p className="text-sm text-muted leading-relaxed">{t.captain.gateDesc}</p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="captain-pin" className="block text-xs font-bold text-ink">
                {t.captain.pinLabel}
              </label>
              <input
                id="captain-pin"
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder={t.captain.pinPlaceholder}
                autoComplete="current-password"
                required
                className="w-full rounded-xl border border-border-strong bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-tertiary focus:border-crimson focus:outline-none"
              />
            </div>

            {authError && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-3 py-2 text-xs font-semibold text-red-600 dark:text-red-400">
                {authError}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={authLoading}>
              {authLoading ? '...' : t.captain.unlockBtn}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 shadow-sm">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.captain.verifiedPill}
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-ink">{t.captain.workspaceTitle}</h1>
          <p className="text-sm text-muted">{t.captain.workspaceSub}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={fetchDispatches} disabled={loadingDispatches}>
            <RefreshCw className={cn('h-4 w-4', loadingDispatches && 'animate-spin')} />
            <span>{t.captain.refreshTasks}</span>
          </Button>
          <Button variant="secondary" size="sm" onClick={handleLock}>
            <Lock className="h-4 w-4" />
            <span>{t.captain.lockGate}</span>
          </Button>
        </div>
      </div>

      {/* Live GPS Broadcast Card */}
      <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5 flex-wrap">
            <Radio className={cn('h-5 w-5', gpsActive ? 'text-emerald-500 animate-pulse' : 'text-muted')} />
            <h2 className="text-base font-extrabold text-ink">{t.captain.gpsTitle}</h2>
            <StatusPill status={gpsActive ? 'ACTIVE' : 'SUSPENDED'}>
              {gpsActive ? t.captain.gpsOn : t.captain.gpsOff}
            </StatusPill>
          </div>
          <p className="text-xs sm:text-sm text-muted">{t.captain.gpsSub}</p>
          {lastCoords && (
            <p className="text-xs font-mono-code text-tertiary">
              LAT {lastCoords.lat.toFixed(5)} • LNG {lastCoords.lng.toFixed(5)} ({lastCoords.time})
            </p>
          )}
        </div>

        <Button
          variant={gpsActive ? 'danger' : 'primary'}
          onClick={toggleGpsBroadcast}
          className="shrink-0"
        >
          <Navigation className="h-4 w-4" />
          <span>{gpsActive ? t.captain.gpsStopBtn : t.captain.gpsToggleBtn}</span>
        </Button>
      </div>

      {/* Active Dispatches Table */}
      <div className="rounded-2xl border border-border-subtle bg-surface shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-border-subtle flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-crimson" />
            <h2 className="text-base font-extrabold text-ink">
              {lang === 'ar' ? 'جدول المهام النشطة' : 'Active Dispatches'}
            </h2>
          </div>
          <span className="text-xs font-semibold text-muted">
            {dispatches.length} {lang === 'ar' ? 'مهمة' : 'tasks'}
          </span>
        </div>

        {loadingDispatches && dispatches.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted">
            {lang === 'ar' ? 'جاري تحميل المهام...' : 'Loading dispatches...'}
          </div>
        ) : dispatches.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted">
            {lang === 'ar' ? 'لا توجد مهام توصيل حالياً.' : 'No active dispatches right now.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start">
              <thead className="bg-subtle text-xs font-bold uppercase text-tertiary border-b border-border-subtle">
                <tr>
                  <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الكود' : 'Dispatch'}</th>
                  <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الحي والعنوان' : 'District & Address'}</th>
                  <th className="px-4 py-3 text-start">{lang === 'ar' ? 'المبلغ' : 'Amount'}</th>
                  <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                  <th className="px-4 py-3 text-start">{lang === 'ar' ? 'المرحلة الحالية' : 'Stage'}</th>
                  <th className="px-4 py-3 text-end">{lang === 'ar' ? 'الإجراء' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {dispatches.map((d) => {
                  const stage = (d.delivery_stage || d.current_step || 'ORDER_PLACED').toUpperCase();
                  const nextStep = getNextStep(d);
                  const amount = d.resale_price ?? d.cash_payout ?? 0;

                  return (
                    <tr key={d.dispatch_id} className="hover:bg-subtle/50 transition-colors">
                      <td className="px-4 py-3.5 font-mono-code text-xs font-bold text-ink">
                        <div>{d.dispatch_id}</div>
                        <div className="text-[11px] text-muted">{d.item_id}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="inline-flex items-center gap-1 font-semibold text-ink">
                          <MapPin className="h-3.5 w-3.5 text-crimson shrink-0" />
                          <span>{t.districts[d.district] || d.district}</span>
                        </div>
                        <div className="text-xs text-muted truncate max-w-[240px]">
                          {d.delivery_address || d.pickup_address || '—'}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-bold text-ink">
                        {formatEGP(amount, lang)}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusPill status={d.status}>{d.status}</StatusPill>
                      </td>
                      <td className="px-4 py-3.5 font-mono-code text-xs text-muted">{stage}</td>
                      <td className="px-4 py-3.5 text-end">
                        {nextStep ? (
                          <Button
                            size="sm"
                            onClick={() => handleAdvanceStage(d)}
                            disabled={steppingId === d.dispatch_id}
                          >
                            <span>{nextStep.replace(/_/g, ' ')}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Button>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" />
                            {lang === 'ar' ? 'مكتمل' : 'Settled'}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
