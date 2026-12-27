import React, { useCallback, useEffect, useState } from 'react';
import {
  Shield,
  ShieldCheck,
  Lock,
  RefreshCw,
  ShoppingBag,
  Banknote,
  TrendingUp,
  Truck,
  Users,
  FileCheck2,
  ScrollText,
  BarChart3,
  Check,
  X,
  UserCheck,
  UserX,
  Star,
} from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { apiFetch } from '@/lib/api';
import type {
  AdminAnalytics,
  KycApplication,
  DriverInfo,
  User,
  AuditLogEntry,
} from '@/lib/types';
import { STORAGE_KEYS, formatEGP, formatNum, cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { StatusPill } from '@/components/ui/Badge';
import { Tabs, TabsList, TabsTrigger, TabsPanels, TabsPanel } from '@/components/ui/Tabs';

type LogKind = 'automation' | 'skipped' | 'corrections';

type AnalyticsPayload = Partial<AdminAnalytics> & {
  total_orders_sold?: number;
  orders_sold_count?: number;
  platform_net_commission?: number;
  driver_cash_payouts?: number;
  financials?: {
    gmv?: number;
    platform_net_commission?: number;
    driver_payouts?: number;
  };
};

type ApplicationRow = KycApplication & { id?: string; role?: string; name?: string };
type DriverRow = DriverInfo & { id?: string };

export function AdminPortalPage() {
  const { t, lang, showToast } = useApp();

  const [unlocked, setUnlocked] = useState<boolean>(() =>
    Boolean(sessionStorage.getItem(STORAGE_KEYS.adminToken))
  );
  const [pin, setPin] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [loading, setLoading] = useState(false);
  const [analytics, setAnalytics] = useState<AnalyticsPayload | null>(null);
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [drivers, setDrivers] = useState<DriverRow[]>([]);

  const [logKind, setLogKind] = useState<LogKind>('automation');
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [logsLoading, setLogsLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const fetchLogs = useCallback(
    async (kind: LogKind) => {
      setLogsLoading(true);
      try {
        const res = await apiFetch<AuditLogEntry[] | { logs?: AuditLogEntry[] }>(
          `/api/logs/${kind}`,
          { authScope: 'admin' }
        );
        const list = Array.isArray(res) ? res : res?.logs ?? [];
        setLogs(list);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to load logs';
        showToast(msg, 'error');
      } finally {
        setLogsLoading(false);
      }
    },
    [showToast]
  );

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [analyticsRes, appsRes, usersRes, driversRes] = await Promise.all([
        apiFetch<AnalyticsPayload>('/api/admin/analytics', { authScope: 'admin' }),
        apiFetch<{ applications?: ApplicationRow[] } | ApplicationRow[]>('/api/admin/applications', {
          authScope: 'admin',
        }),
        apiFetch<{ users?: User[] } | User[]>('/api/admin/users', { authScope: 'admin' }),
        apiFetch<{ drivers?: DriverRow[] } | DriverRow[]>('/api/admin/drivers', {
          authScope: 'admin',
        }),
      ]);

      setAnalytics(analyticsRes);
      setApplications(Array.isArray(appsRes) ? appsRes : appsRes?.applications ?? []);
      setUsers(Array.isArray(usersRes) ? usersRes : usersRes?.users ?? []);
      setDrivers(Array.isArray(driversRes) ? driversRes : driversRes?.drivers ?? []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load admin data';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (unlocked) {
      void fetchAllData();
      void fetchLogs(logKind);
    }
  }, [unlocked, fetchAllData, fetchLogs, logKind]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) return;
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await apiFetch<{ success: boolean; token: string }>('/api/auth/gate', {
        method: 'POST',
        authScope: 'none',
        body: JSON.stringify({ portal: 'admin', pin: pin.trim() }),
      });
      if (res?.token) {
        sessionStorage.setItem(STORAGE_KEYS.adminToken, res.token);
        setUnlocked(true);
        setPin('');
        showToast(t.admin.verifiedPill, 'success');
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
    sessionStorage.removeItem(STORAGE_KEYS.adminToken);
    setUnlocked(false);
    setAnalytics(null);
    setApplications([]);
    setUsers([]);
    setDrivers([]);
    setLogs([]);
    showToast(t.admin.lockGate, 'info');
  };

  const handleReviewApp = async (appId: string, action: 'APPROVE' | 'REJECT') => {
    setBusyId(appId);
    try {
      await apiFetch(`/api/admin/applications/${encodeURIComponent(appId)}/review`, {
        method: 'POST',
        authScope: 'admin',
        body: JSON.stringify({ action }),
      });
      showToast(`${appId}: ${action}`, 'success');
      await fetchAllData();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Review failed';
      showToast(msg, 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleUserStatus = async (u: User) => {
    const nextStatus = (u.status || 'ACTIVE').toUpperCase() === 'BLOCKED' ? 'ACTIVE' : 'BLOCKED';
    setBusyId(u.id);
    try {
      await apiFetch(`/api/admin/users/${encodeURIComponent(u.id)}/status`, {
        method: 'POST',
        authScope: 'admin',
        body: JSON.stringify({ status: nextStatus }),
      });
      showToast(`${u.full_name} → ${nextStatus}`, 'success');
      setUsers((prev) =>
        prev.map((row) => (row.id === u.id ? { ...row, status: nextStatus } : row))
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Status update failed';
      showToast(msg, 'error');
    } finally {
      setBusyId(null);
    }
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-14">
        <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 shadow-md space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="h-14 w-14 rounded-2xl bg-crimson-light text-crimson flex items-center justify-center">
              <Shield className="h-7 w-7" />
            </div>
            <h1 className="text-xl font-extrabold text-ink">{t.admin.gateTitle}</h1>
            <p className="text-sm text-muted leading-relaxed">{t.admin.gateDesc}</p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-pin" className="block text-xs font-bold text-ink">
                {t.admin.pinLabel}
              </label>
              <input
                id="admin-pin"
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder={t.admin.pinPlaceholder}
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
              {authLoading ? '...' : t.admin.unlockBtn}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  const totalSold =
    analytics?.total_sold_items ?? analytics?.total_orders_sold ?? analytics?.orders_sold_count ?? 0;
  const totalGmv = analytics?.total_gmv ?? analytics?.financials?.gmv ?? 0;
  const totalCommission =
    analytics?.total_commission_earned ??
    analytics?.platform_net_commission ??
    analytics?.financials?.platform_net_commission ??
    0;
  const totalPayouts =
    analytics?.total_seller_payouts ??
    analytics?.driver_cash_payouts ??
    analytics?.financials?.driver_payouts ??
    0;

  const dailyVolume = analytics?.daily_volume ?? [];
  const maxVolume = Math.max(1, ...dailyVolume.map((d) => Number(d.volume || 0)));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 shadow-sm">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.admin.verifiedPill}
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-ink">{t.admin.workspaceTitle}</h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              void fetchAllData();
              void fetchLogs(logKind);
            }}
            disabled={loading}
          >
            <RefreshCw className={cn('h-4 w-4', loading && 'animate-spin')} />
            <span>{t.common.refreshList}</span>
          </Button>
          <Button variant="secondary" size="sm" onClick={handleLock}>
            <Lock className="h-4 w-4" />
            <span>{t.admin.lockGate}</span>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-muted">
            <span>{t.admin.kpiSold}</span>
            <ShoppingBag className="h-4 w-4 text-crimson" />
          </div>
          <div className="text-2xl font-extrabold text-ink">{formatNum(totalSold, lang)}</div>
        </div>

        <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-muted">
            <span>{t.admin.kpiGmv}</span>
            <Banknote className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold text-ink">{formatEGP(totalGmv, lang)}</div>
        </div>

        <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-muted">
            <span>{t.admin.kpiNet}</span>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-extrabold text-crimson">{formatEGP(totalCommission, lang)}</div>
        </div>

        <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-muted">
            <span>{t.admin.kpiPayouts}</span>
            <Truck className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-ink">{formatEGP(totalPayouts, lang)}</div>
        </div>
      </div>

      {/* Daily Volume Bar Chart */}
      <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-crimson" />
            <h2 className="text-base font-extrabold text-ink">
              {lang === 'ar' ? 'حجم التداول اليومي (GMV)' : 'Daily Trading Volume (GMV)'}
            </h2>
          </div>
          <span className="text-xs text-muted">
            {dailyVolume.length} {lang === 'ar' ? 'أيام' : 'days'}
          </span>
        </div>

        {dailyVolume.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted">
            {lang === 'ar' ? 'لا توجد بيانات تداول يومية بعد.' : 'No daily volume data yet.'}
          </div>
        ) : (
          <div className="flex items-end gap-2 sm:gap-3 h-44 pt-4 overflow-x-auto">
            {dailyVolume.map((entry) => {
              const pct = Math.max(6, Math.round((Number(entry.volume || 0) / maxVolume) * 100));
              return (
                <div
                  key={entry.date}
                  className="flex-1 min-w-[44px] flex flex-col items-center justify-end gap-1.5 h-full group"
                >
                  <span className="text-[10px] font-mono-code text-muted opacity-0 group-hover:opacity-100 transition-opacity">
                    {formatEGP(entry.volume, lang)}
                  </span>
                  <div className="w-full max-w-[40px] flex-1 flex items-end">
                    <div
                      style={{ height: `${pct}%` }}
                      className="w-full rounded-t-lg bg-crimson/85 group-hover:bg-crimson transition-all"
                      title={`${entry.date}: ${formatEGP(entry.volume, lang)}`}
                    />
                  </div>
                  <span className="text-[10px] font-mono-code text-tertiary truncate max-w-full">
                    {entry.date.slice(5)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Governance Tabs */}
      <Tabs defaultValue="kyc" className="space-y-4">
        <TabsList className="w-full sm:w-auto overflow-x-auto">
          <TabsTrigger value="kyc">
            <FileCheck2 className="h-4 w-4" />
            <span>{lang === 'ar' ? 'طلبات الشراكة (KYC)' : 'KYC Desk'}</span>
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="h-4 w-4" />
            <span>{lang === 'ar' ? 'المستخدمون' : 'Users'}</span>
          </TabsTrigger>
          <TabsTrigger value="drivers">
            <Truck className="h-4 w-4" />
            <span>{lang === 'ar' ? 'أسطول الكباتن' : 'Fleet Matrix'}</span>
          </TabsTrigger>
          <TabsTrigger value="logs">
            <ScrollText className="h-4 w-4" />
            <span>{lang === 'ar' ? 'سجلات التدقيق' : 'Audit Logs'}</span>
          </TabsTrigger>
        </TabsList>

        <TabsPanels>
          {/* Tab 1: KYC Approval Desk */}
          <TabsPanel value="kyc">
            <div className="rounded-2xl border border-border-subtle bg-surface shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-border-subtle flex items-center justify-between">
                <h2 className="text-base font-extrabold text-ink">{t.admin.appsTitle}</h2>
                <span className="text-xs font-semibold text-muted">{applications.length}</span>
              </div>
              {applications.length === 0 ? (
                <div className="p-10 text-center text-sm text-muted">
                  {lang === 'ar' ? 'لا توجد طلبات حالياً.' : 'No KYC applications found.'}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-start">
                    <thead className="bg-subtle text-xs font-bold uppercase text-tertiary border-b border-border-subtle">
                      <tr>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'المتقدم' : 'Applicant'}</th>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الدور' : 'Role'}</th>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الحي' : 'District'}</th>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'التفاصيل' : 'Details'}</th>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                        <th className="px-4 py-3 text-end">{lang === 'ar' ? 'القرار' : 'Decision'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {applications.map((app) => {
                        const appId = app.application_id || app.id || '';
                        const role = app.role_requested || app.role || 'seller';
                        const applicantName = app.full_name || app.name || '—';
                        const isPending = (app.status || '').toUpperCase() === 'PENDING';

                        return (
                          <tr key={appId} className="hover:bg-subtle/50 transition-colors">
                            <td className="px-4 py-3.5">
                              <div className="font-bold text-ink">{applicantName}</div>
                              <div className="text-xs font-mono-code text-muted">{app.phone}</div>
                            </td>
                            <td className="px-4 py-3.5 capitalize font-semibold">{role}</td>
                            <td className="px-4 py-3.5">{t.districts[app.district] || app.district}</td>
                            <td className="px-4 py-3.5 text-xs text-muted">
                              {app.shop_name || app.vehicle_type || app.seller_tier || '—'}
                            </td>
                            <td className="px-4 py-3.5">
                              <StatusPill status={app.status}>{app.status}</StatusPill>
                            </td>
                            <td className="px-4 py-3.5 text-end">
                              {isPending && appId ? (
                                <div className="inline-flex items-center gap-1.5">
                                  <Button
                                    size="sm"
                                    onClick={() => handleReviewApp(appId, 'APPROVE')}
                                    disabled={busyId === appId}
                                  >
                                    <Check className="h-3.5 w-3.5" />
                                    <span>{lang === 'ar' ? 'قبول' : 'Approve'}</span>
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleReviewApp(appId, 'REJECT')}
                                    disabled={busyId === appId}
                                  >
                                    <X className="h-3.5 w-3.5" />
                                    <span>{lang === 'ar' ? 'رفض' : 'Reject'}</span>
                                  </Button>
                                </div>
                              ) : (
                                <span className="text-xs text-tertiary">—</span>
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
          </TabsPanel>

          {/* Tab 2: User Moderation */}
          <TabsPanel value="users">
            <div className="rounded-2xl border border-border-subtle bg-surface shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-border-subtle flex items-center justify-between">
                <h2 className="text-base font-extrabold text-ink">{t.admin.usersTitle}</h2>
                <span className="text-xs font-semibold text-muted">{users.length}</span>
              </div>
              {users.length === 0 ? (
                <div className="p-10 text-center text-sm text-muted">
                  {lang === 'ar' ? 'لا يوجد مستخدمون.' : 'No users found.'}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-start">
                    <thead className="bg-subtle text-xs font-bold uppercase text-tertiary border-b border-border-subtle">
                      <tr>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الاسم' : 'User'}</th>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الدور' : 'Role'}</th>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الحي' : 'District'}</th>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                        <th className="px-4 py-3 text-end">{lang === 'ar' ? 'إجراء' : 'Action'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {users.map((u) => {
                        const isBlocked = (u.status || 'ACTIVE').toUpperCase() === 'BLOCKED';
                        return (
                          <tr key={u.id} className="hover:bg-subtle/50 transition-colors">
                            <td className="px-4 py-3.5">
                              <div className="font-bold text-ink">{u.full_name}</div>
                              <div className="text-xs text-muted">{u.email || u.username || u.id}</div>
                            </td>
                            <td className="px-4 py-3.5 capitalize font-semibold">{u.role}</td>
                            <td className="px-4 py-3.5">
                              {u.district ? t.districts[u.district] || u.district : '—'}
                            </td>
                            <td className="px-4 py-3.5">
                              <StatusPill status={u.status || 'ACTIVE'}>
                                {u.status || 'ACTIVE'}
                              </StatusPill>
                            </td>
                            <td className="px-4 py-3.5 text-end">
                              <Button
                                size="sm"
                                variant={isBlocked ? 'outline' : 'danger'}
                                onClick={() => handleToggleUserStatus(u)}
                                disabled={busyId === u.id}
                              >
                                {isBlocked ? (
                                  <>
                                    <UserCheck className="h-3.5 w-3.5" />
                                    <span>{lang === 'ar' ? 'تفعيل' : 'Activate'}</span>
                                  </>
                                ) : (
                                  <>
                                    <UserX className="h-3.5 w-3.5" />
                                    <span>{lang === 'ar' ? 'حظر' : 'Block'}</span>
                                  </>
                                )}
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </TabsPanel>

          {/* Tab 3: Captain Fleet Matrix */}
          <TabsPanel value="drivers">
            <div className="rounded-2xl border border-border-subtle bg-surface shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-border-subtle flex items-center justify-between">
                <h2 className="text-base font-extrabold text-ink">{t.admin.driversTitle}</h2>
                <span className="text-xs font-semibold text-muted">{drivers.length}</span>
              </div>
              {drivers.length === 0 ? (
                <div className="p-10 text-center text-sm text-muted">
                  {lang === 'ar' ? 'لا يوجد كباتن مسجلون.' : 'No drivers registered.'}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-start">
                    <thead className="bg-subtle text-xs font-bold uppercase text-tertiary border-b border-border-subtle">
                      <tr>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الكابتن' : 'Captain'}</th>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الحي' : 'District'}</th>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'المركبة' : 'Vehicle'}</th>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'التقييم' : 'Rating'}</th>
                        <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {drivers.map((drv) => {
                        const id = drv.driver_id || drv.id || drv.phone;
                        return (
                          <tr key={id} className="hover:bg-subtle/50 transition-colors">
                            <td className="px-4 py-3.5">
                              <div className="font-bold text-ink">{drv.name}</div>
                              <div className="text-xs font-mono-code text-muted">{drv.phone}</div>
                            </td>
                            <td className="px-4 py-3.5">{t.districts[drv.district] || drv.district}</td>
                            <td className="px-4 py-3.5 capitalize">{drv.vehicle_type || '—'}</td>
                            <td className="px-4 py-3.5">
                              <span className="inline-flex items-center gap-1 font-semibold">
                                <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                                {drv.rating ?? '5.0'}
                                {typeof drv.completed_trips === 'number' && (
                                  <span className="text-xs text-muted">({drv.completed_trips})</span>
                                )}
                              </span>
                            </td>
                            <td className="px-4 py-3.5">
                              <StatusPill status={drv.status}>{drv.status}</StatusPill>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </TabsPanel>

          {/* Tab 4: CSV Audit Logs */}
          <TabsPanel value="logs">
            <div className="rounded-2xl border border-border-subtle bg-surface shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-base font-extrabold text-ink">{t.admin.logsTitle}</h2>
                <div className="flex items-center gap-1.5">
                  {(['automation', 'skipped', 'corrections'] as const).map((kind) => (
                    <Button
                      key={kind}
                      size="sm"
                      variant={logKind === kind ? 'primary' : 'outline'}
                      onClick={() => setLogKind(kind)}
                    >
                      {kind}
                    </Button>
                  ))}
                </div>
              </div>

              {logsLoading ? (
                <div className="p-10 text-center text-sm text-muted">
                  {lang === 'ar' ? 'جاري تحميل السجلات...' : 'Loading logs...'}
                </div>
              ) : logs.length === 0 ? (
                <div className="p-10 text-center text-sm text-muted">
                  {lang === 'ar' ? 'لا توجد سجلات.' : 'No log entries found.'}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-start">
                    <thead className="bg-subtle font-bold uppercase text-tertiary border-b border-border-subtle">
                      <tr>
                        <th className="px-4 py-3 text-start">Timestamp</th>
                        <th className="px-4 py-3 text-start">Action</th>
                        <th className="px-4 py-3 text-start">Item</th>
                        <th className="px-4 py-3 text-start">Status</th>
                        <th className="px-4 py-3 text-start">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {logs.map((entry, idx) => (
                        <tr key={`${entry.timestamp || idx}-${idx}`} className="hover:bg-subtle/50">
                          <td className="px-4 py-2.5 font-mono-code text-muted whitespace-nowrap">
                            {entry.timestamp || '—'}
                          </td>
                          <td className="px-4 py-2.5 font-bold text-ink">{entry.action || '—'}</td>
                          <td className="px-4 py-2.5 font-mono-code">{entry.item_id || '—'}</td>
                          <td className="px-4 py-2.5">
                            {entry.status ? <StatusPill status={entry.status}>{entry.status}</StatusPill> : '—'}
                          </td>
                          <td className="px-4 py-2.5 text-muted max-w-md truncate">
                            {entry.details || entry.reason || '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </TabsPanel>
        </TabsPanels>
      </Tabs>
    </div>
  );
}
