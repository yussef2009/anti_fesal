import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Heart,
  Loader2,
  LogIn,
  LogOut,
  MapPin,
  Moon,
  Package,
  Settings,
  ShoppingBag,
  Sun,
  User as UserIcon,
} from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { apiFetch } from '@/lib/api';
import type { Item } from '@/lib/types';
import {
  FALLBACK_SVG_URI,
  formatEGP,
  formatNum,
  resolveItemImages,
} from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { GradeBadge, StatusPill } from '@/components/ui/Badge';
import { Tabs, TabsList, TabsPanel, TabsPanels, TabsTrigger } from '@/components/ui/Tabs';
import { AuthDialog } from './AuthDialog';

interface RawSellerItem {
  id?: string;
  item_id?: string;
  title?: string;
  category?: string;
  district?: string;
  condition_grade?: string;
  grade?: string;
  expected_resale_price?: number;
  resale_price?: number;
  recommended_purchase_price?: number;
  status?: string;
}

interface RawDeal {
  id?: string;
  deal_id?: string;
  item_id?: string;
  item_title?: string;
  agreed_price?: number;
  delivery_district?: string;
  status?: string;
  created_at?: string;
}

interface AccountDataResponse {
  user_id: string;
  role: string;
  seller_data: {
    items_count: number;
    total_buyout_payouts: number;
    recent_items: RawSellerItem[];
  };
  buyer_data: {
    active_reservations: number;
    total_spent: number;
    recent_deals: RawDeal[];
  };
}

type FavoriteItem = Item & {
  id?: string;
  condition_grade?: string;
  expected_resale_price?: number;
};

interface ItemsListResponse {
  items?: FavoriteItem[];
}

export function AccountPage() {
  const {
    t,
    lang,
    setLang,
    theme,
    setTheme,
    user,
    clearSession,
    favorites,
    toggleFavorite,
    showToast,
  } = useApp();
  const navigate = useNavigate();
  const [authOpen, setAuthOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const accountQuery = useQuery({
    queryKey: ['account-data', user?.id],
    queryFn: () => apiFetch<AccountDataResponse>('/api/user/account-data'),
    enabled: Boolean(user),
  });

  const favoritesQuery = useQuery<FavoriteItem[]>({
    queryKey: ['favorite-items', favorites],
    queryFn: async () => {
      const res = await apiFetch<ItemsListResponse | FavoriteItem[]>(
        '/api/items?limit=100'
      );
      const list = Array.isArray(res) ? res : res.items || [];
      return list.filter((it) => {
        const id = it.item_id || it.id || '';
        return favorites.includes(id);
      });
    },
    enabled: Boolean(user) && favorites.length > 0,
  });

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 text-center">
        <div className="rounded-2xl border border-border-subtle bg-surface p-8 space-y-4 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-crimson-light text-crimson">
            <UserIcon className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-ink">{t.account.guestName}</h1>
          <p className="text-sm text-muted">
            {lang === 'ar'
              ? 'سجّل الدخول أو أنشئ حساباً لمتابعة معروضاتك وحجوزاتك والمفضلة.'
              : 'Sign in or create an account to manage your listings, orders, and favorites.'}
          </p>
          <Button onClick={() => setAuthOpen(true)} size="lg">
            <LogIn className="h-4 w-4" />
            {t.signInLabel}
          </Button>
        </div>
        <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
      </div>
    );
  }

  const sellerData = accountQuery.data?.seller_data;
  const buyerData = accountQuery.data?.buyer_data;

  const handleSignOut = () => {
    clearSession();
    showToast(
      lang === 'ar' ? 'تم تسجيل الخروج' : 'Signed out',
      'info'
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-crimson-light text-crimson font-extrabold text-lg">
            {user.full_name.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-ink">{user.full_name}</h1>
              <StatusPill status={user.role.toUpperCase()} />
            </div>
            <p className="text-xs text-muted">
              {user.email || user.username || user.id}
              {user.district ? ` • ${t.districts[user.district] || user.district}` : ''}
            </p>
          </div>
        </div>

        <Button variant="outline" onClick={handleSignOut}>
          <LogOut className="h-4 w-4" />
          {t.account.logout}
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="flex-wrap">
          <TabsTrigger value="overview">
            <UserIcon className="h-4 w-4" />
            {t.account.navInfo}
          </TabsTrigger>
          <TabsTrigger value="seller">
            <Package className="h-4 w-4" />
            {t.account.navSeller}
          </TabsTrigger>
          <TabsTrigger value="buyer">
            <ShoppingBag className="h-4 w-4" />
            {t.account.navBuyer}
          </TabsTrigger>
          <TabsTrigger value="favorites">
            <Heart className="h-4 w-4" />
            {t.account.navFavorites} ({formatNum(favorites.length, lang)})
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="h-4 w-4" />
            {t.account.navSettings}
          </TabsTrigger>
        </TabsList>

        <TabsPanels className="mt-5">
          {/* Overview */}
          <TabsPanel value="overview" className="space-y-6">
            {accountQuery.isLoading ? (
              <div className="flex items-center justify-center py-12 text-muted">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-border-subtle bg-surface p-5 space-y-1">
                    <p className="text-xs font-semibold text-muted">
                      {t.account.kpiSellerTitle}
                    </p>
                    <p className="text-2xl font-extrabold text-ink">
                      {formatNum(sellerData?.items_count ?? 0, lang)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border-subtle bg-surface p-5 space-y-1">
                    <p className="text-xs font-semibold text-muted">
                      {t.account.kpiBuyerTitle}
                    </p>
                    <p className="text-2xl font-extrabold text-ink">
                      {formatNum(buyerData?.active_reservations ?? 0, lang)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border-subtle bg-surface p-5 space-y-1">
                    <p className="text-xs font-semibold text-muted">
                      {t.account.kpiCashTitle}
                    </p>
                    <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                      {formatEGP(sellerData?.total_buyout_payouts ?? 0, lang)}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-border-subtle bg-surface p-5 space-y-3">
                  <h2 className="text-lg font-extrabold text-ink">
                    {t.account.infoTitle}
                  </h2>
                  <p className="text-sm text-muted">{t.account.infoSubtitle}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-sm">
                    <div>
                      <span className="text-xs text-muted block">
                        {lang === 'ar' ? 'الاسم' : 'Name'}
                      </span>
                      <span className="font-bold text-ink">{user.full_name}</span>
                    </div>
                    <div>
                      <span className="text-xs text-muted block">
                        {lang === 'ar' ? 'الهاتف' : 'Phone'}
                      </span>
                      <span className="font-bold text-ink">{user.phone || '—'}</span>
                    </div>
                    <div>
                      <span className="text-xs text-muted block">
                        {lang === 'ar' ? 'الحي' : 'District'}
                      </span>
                      <span className="font-bold text-ink">
                        {user.district ? t.districts[user.district] || user.district : '—'}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-muted block">
                        {lang === 'ar' ? 'الحالة' : 'Status'}
                      </span>
                      <StatusPill status={user.status || 'ACTIVE'} />
                    </div>
                  </div>
                </div>
              </>
            )}
          </TabsPanel>

          {/* My Seller Listings */}
          <TabsPanel value="seller">
            <div className="rounded-2xl border border-border-subtle bg-surface overflow-hidden">
              {sellerData?.recent_items && sellerData.recent_items.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-start">
                    <thead className="bg-subtle text-xs text-muted">
                      <tr>
                        <th className="px-4 py-3 font-bold">ID</th>
                        <th className="px-4 py-3 font-bold">
                          {lang === 'ar' ? 'السلعة' : 'Item'}
                        </th>
                        <th className="px-4 py-3 font-bold">
                          {lang === 'ar' ? 'الدرجة' : 'Grade'}
                        </th>
                        <th className="px-4 py-3 font-bold">
                          {lang === 'ar' ? 'السعر العادل' : 'Resale Price'}
                        </th>
                        <th className="px-4 py-3 font-bold">
                          {lang === 'ar' ? 'الحالة' : 'Status'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {sellerData.recent_items.map((it, idx) => {
                        const id = it.item_id || it.id || `item-${idx}`;
                        const grade = it.condition_grade || it.grade || 'B';
                        const price = it.expected_resale_price ?? it.resale_price ?? 0;
                        return (
                          <tr key={id} className="hover:bg-subtle/50">
                            <td className="px-4 py-3 font-mono text-xs">{id}</td>
                            <td className="px-4 py-3 font-semibold text-ink">
                              {it.title || '—'}
                            </td>
                            <td className="px-4 py-3">
                              <GradeBadge grade={grade} />
                            </td>
                            <td className="px-4 py-3 font-bold">
                              {formatEGP(price, lang)}
                            </td>
                            <td className="px-4 py-3">
                              <StatusPill status={it.status || 'PENDING'} />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center space-y-3">
                  <p className="text-sm text-muted">
                    {lang === 'ar'
                      ? 'لا توجد معروضات مسجلة لحسابك حتى الآن.'
                      : 'No seller listings yet.'}
                  </p>
                  <Button onClick={() => navigate('/sell')}>{t.sellCta}</Button>
                </div>
              )}
            </div>
          </TabsPanel>

          {/* My Buyer Orders */}
          <TabsPanel value="buyer">
            <div className="rounded-2xl border border-border-subtle bg-surface overflow-hidden">
              {buyerData?.recent_deals && buyerData.recent_deals.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-start">
                    <thead className="bg-subtle text-xs text-muted">
                      <tr>
                        <th className="px-4 py-3 font-bold">Deal ID</th>
                        <th className="px-4 py-3 font-bold">
                          {lang === 'ar' ? 'السلعة' : 'Item'}
                        </th>
                        <th className="px-4 py-3 font-bold">
                          {lang === 'ar' ? 'السعر' : 'Price'}
                        </th>
                        <th className="px-4 py-3 font-bold">
                          {lang === 'ar' ? 'الحالة' : 'Status'}
                        </th>
                        <th className="px-4 py-3 font-bold">
                          {lang === 'ar' ? 'تتبع' : 'Track'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {buyerData.recent_deals.map((deal, idx) => {
                        const dealId = deal.deal_id || deal.id || `DEAL-${idx}`;
                        const trackTarget = deal.deal_id || deal.id || deal.item_id || '';
                        return (
                          <tr key={dealId} className="hover:bg-subtle/50">
                            <td className="px-4 py-3 font-mono text-xs">{dealId}</td>
                            <td className="px-4 py-3 font-semibold text-ink">
                              {deal.item_title || deal.item_id || '—'}
                            </td>
                            <td className="px-4 py-3 font-bold">
                              {formatEGP(deal.agreed_price ?? 0, lang)}
                            </td>
                            <td className="px-4 py-3">
                              <StatusPill status={deal.status || 'PENDING'} />
                            </td>
                            <td className="px-4 py-3">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  navigate(`/tracking?q=${encodeURIComponent(trackTarget)}`)
                                }
                              >
                                <MapPin className="h-3.5 w-3.5" />
                                {t.mobNav.track}
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center space-y-3">
                  <p className="text-sm text-muted">
                    {lang === 'ar'
                      ? 'لا توجد حجوزات شراء حتى الآن.'
                      : 'No buyer orders yet.'}
                  </p>
                  <Button onClick={() => navigate('/showroom')}>
                    {t.nav.showroom}
                  </Button>
                </div>
              )}
            </div>
          </TabsPanel>

          {/* Saved Favorites */}
          <TabsPanel value="favorites">
            {favorites.length === 0 ? (
              <div className="rounded-2xl border border-border-subtle bg-surface p-8 text-center space-y-3">
                <p className="text-sm text-muted">
                  {lang === 'ar'
                    ? 'قائمة المفضلة فارغة حالياً.'
                    : 'Your favorites list is empty.'}
                </p>
                <Button onClick={() => navigate('/showroom')}>{t.nav.showroom}</Button>
              </div>
            ) : favoritesQuery.isLoading ? (
              <div className="flex items-center justify-center py-12 text-muted">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {(favoritesQuery.data || []).map((item) => {
                  const id = item.item_id || item.id || '';
                  const img = resolveItemImages(item)[0];
                  const grade = item.grade || item.condition_grade || 'B';
                  const price = item.resale_price ?? item.expected_resale_price ?? 0;
                  return (
                    <div
                      key={id}
                      className="rounded-2xl border border-border-subtle bg-surface overflow-hidden flex flex-col"
                    >
                      <div className="relative aspect-[4/3] bg-subtle">
                        <img
                          src={img}
                          alt={item.title}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_SVG_URI;
                          }}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => toggleFavorite(id)}
                          aria-label="Remove favorite"
                          className="absolute top-2.5 end-2.5 rounded-full bg-surface/90 p-2 text-crimson shadow-sm cursor-pointer"
                        >
                          <Heart className="h-4 w-4 fill-current" />
                        </button>
                      </div>
                      <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <GradeBadge grade={grade} />
                            <span className="text-xs text-muted">
                              {t.districts[item.district] || item.district}
                            </span>
                          </div>
                          <h3 className="mt-1.5 font-bold text-ink line-clamp-1">
                            {item.title}
                          </h3>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <span className="font-extrabold text-crimson">
                            {formatEGP(price, lang)}
                          </span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => navigate('/showroom')}
                          >
                            {t.nav.showroom}
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </TabsPanel>

          {/* Settings */}
          <TabsPanel value="settings">
            <div className="rounded-2xl border border-border-subtle bg-surface p-5 space-y-5 max-w-2xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-ink">
                    {lang === 'ar' ? 'لغة الواجهة' : 'Interface Language'}
                  </h3>
                  <p className="text-xs text-muted">
                    {lang === 'ar'
                      ? 'التبديل بين العربية والإنجليزية'
                      : 'Switch between Arabic and English'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={lang === 'ar' ? 'primary' : 'outline'}
                    onClick={() => setLang('ar')}
                  >
                    العربية
                  </Button>
                  <Button
                    size="sm"
                    variant={lang === 'en' ? 'primary' : 'outline'}
                    onClick={() => setLang('en')}
                  >
                    English
                  </Button>
                </div>
              </div>

              <div className="border-t border-border-subtle pt-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-ink">
                    {lang === 'ar' ? 'المظهر' : 'Appearance'}
                  </h3>
                  <p className="text-xs text-muted">
                    {lang === 'ar'
                      ? 'الوضع الفاتح أو الداكن'
                      : 'Light or dark theme'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={theme === 'light' ? 'primary' : 'outline'}
                    onClick={() => setTheme('light')}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    {lang === 'ar' ? 'فاتح' : 'Light'}
                  </Button>
                  <Button
                    size="sm"
                    variant={theme === 'dark' ? 'primary' : 'outline'}
                    onClick={() => setTheme('dark')}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    {lang === 'ar' ? 'داكن' : 'Dark'}
                  </Button>
                </div>
              </div>
            </div>
          </TabsPanel>
        </TabsPanels>
      </Tabs>
    </div>
  );
}

export default AccountPage;
