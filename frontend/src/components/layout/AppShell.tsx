import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  WifiOff,
  MapPin,
  Search,
  Sparkles,
  Handshake,
  Sun,
  Moon,
  User as UserIcon,
  Store,
  Truck,
  BarChart3,
  ShieldCheck,
  KeyRound,
  Shield,
  Languages,
} from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { ALEXANDRIA_DISTRICTS, cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { AuthDialog } from '@/features/account/AuthDialog';
import { PartnerKycDialog } from '@/features/kyc/PartnerKycDialog';

export function AppShell({ children }: { children?: React.ReactNode }) {
  const {
    t,
    lang,
    toggleLang,
    theme,
    toggleTheme,
    user,
    selectedDistrict,
    setSelectedDistrict,
    isOffline,
    setCmdOpen,
  } = useApp();

  const navigate = useNavigate();
  const [authOpen, setAuthOpen] = useState(false);
  const [partnerOpen, setPartnerOpen] = useState(false);

  const handleAccountClick = () => {
    if (user) {
      navigate('/account');
    } else {
      setAuthOpen(true);
    }
  };

  const navLinks = [
    { to: '/', label: t.nav.showroom, icon: Store, end: true },
    { to: '/tracking', label: t.nav.tracking, icon: Truck, end: false },
    { to: '/price-index', label: t.nav.priceIndex, icon: BarChart3, end: false },
    { to: '/about', label: t.nav.about, icon: ShieldCheck, end: false },
  ];

  return (
    <div className="min-h-dvh flex flex-col bg-canvas text-ink">
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[100] focus:rounded-lg focus:bg-crimson focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        {t.skipToContent}
      </a>

      {/* Offline Status Banner */}
      {isOffline && (
        <div
          role="status"
          className="bg-amber-500 text-slate-950 px-4 py-2 text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
        >
          <WifiOff className="h-4 w-4 shrink-0" />
          <span>{t.offlineBanner}</span>
        </div>
      )}

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[var(--header-bg)] border-b border-[var(--header-border)] backdrop-blur-md text-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo + Brand */}
          <Link
            to="/"
            aria-label={t.header.homeAria}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <img
              src="/logo.png"
              alt={t.brandName}
              className="h-9 w-9 rounded-xl object-cover ring-1 ring-white/15 group-hover:ring-crimson transition-all"
            />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="font-extrabold text-base tracking-tight text-white">
                {t.brandName}
              </span>
              <span className="text-[10px] font-medium text-slate-400">
                Alexandria
              </span>
            </div>
          </Link>

          {/* Alexandria District Selector */}
          <div className="hidden lg:flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/10 px-2.5 py-1.5 text-xs">
            <MapPin className="h-3.5 w-3.5 text-crimson shrink-0" />
            <select
              aria-label={t.header.districtLabel}
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer [&>option]:bg-slate-900 [&>option]:text-white"
            >
              <option value="All">{t.allDistricts}</option>
              {ALEXANDRIA_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {t.districts[d] || d}
                </option>
              ))}
            </select>
          </div>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            aria-label={t.header.openSearch}
            className="flex-1 max-w-md flex items-center justify-between gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 px-3 py-2 text-xs sm:text-sm text-slate-300 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2 min-w-0">
              <Search className="h-4 w-4 text-slate-400 shrink-0" />
              <span className="truncate">{t.searchPlaceholder}</span>
            </span>
            <kbd className="hidden sm:inline-flex items-center rounded-md bg-white/10 border border-white/15 px-1.5 py-0.5 text-[11px] font-mono-code text-slate-200 shrink-0">
              {t.header.cmdHint}
            </kbd>
          </button>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Button
              size="sm"
              onClick={() => navigate('/sell')}
              className="hidden md:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.sellCta}</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPartnerOpen(true)}
              className="hidden lg:inline-flex text-slate-200 hover:bg-white/10 hover:text-white border border-white/15"
            >
              <Handshake className="h-3.5 w-3.5" />
              <span>{t.header.partnerBtn}</span>
            </Button>

            <button
              type="button"
              onClick={toggleLang}
              title={t.langBtnTitle}
              className="inline-flex items-center gap-1 rounded-xl bg-white/10 hover:bg-white/20 px-2.5 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{t.langCodeBadge}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.header.themeAria}
              className="inline-flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 p-2 text-white transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-300" />
              ) : (
                <Moon className="h-4 w-4 text-slate-200" />
              )}
            </button>

            <button
              type="button"
              onClick={handleAccountClick}
              aria-label={t.header.accountAria}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 px-3 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <UserIcon className="h-3.5 w-3.5" />
              <span className="max-w-[100px] truncate">
                {user ? user.full_name || t.accountBtn : t.signInLabel}
              </span>
            </button>
          </div>
        </div>

        {/* Secondary Desktop Navigation Bar */}
        <nav
          aria-label={t.nav.ariaLabel}
          className="hidden md:block bg-[var(--header-sub)] border-t border-[var(--header-border)]"
        >
          <div className="mx-auto max-w-7xl px-6 h-11 flex items-center justify-between gap-4 text-xs font-semibold">
            <div className="flex items-center gap-1">
              {navLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      cn(
                        'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors',
                        isActive
                          ? 'bg-crimson text-white'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      )
                    }
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Link
                to="/#delivery"
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 hover:bg-white/10 hover:text-white transition-colors"
              >
                <KeyRound className="h-3 w-3 text-emerald-400" />
                <span>{lang === 'ar' ? 'بوابة الكابتن' : 'Captain Portal'}</span>
              </Link>
              <Link
                to="/#admin"
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Shield className="h-3 w-3 text-amber-400" />
                <span>{lang === 'ar' ? 'الإدارة' : 'Admin'}</span>
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1 pb-20 md:pb-10">
        {children ?? <Outlet />}
      </main>

      {/* Footer */}
      <footer className="border-t border-border-subtle bg-surface text-ink pb-20 md:pb-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo.png"
                  alt={t.brandName}
                  className="h-9 w-9 rounded-xl object-cover border border-border-subtle"
                />
                <span className="font-extrabold text-base">{t.brandFull}</span>
              </div>
              <p className="text-xs leading-relaxed text-muted">{t.footerDesc}</p>
              <p className="text-xs font-bold text-crimson">{t.footerSlogan}</p>
            </div>

            {/* Categories */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-tertiary">
                {t.footerColCategories}
              </h3>
              <ul className="space-y-1.5 text-xs text-muted">
                <li>
                  <Link to="/" className="hover:text-crimson transition-colors">
                    {t.footerCatAll}
                  </Link>
                </li>
                <li>
                  <Link to="/?category=Appliances" className="hover:text-crimson transition-colors">
                    {t.footerCatAppliances}
                  </Link>
                </li>
                <li>
                  <Link to="/?category=Electronics" className="hover:text-crimson transition-colors">
                    {t.footerCatElectronics}
                  </Link>
                </li>
                <li>
                  <Link to="/?category=Furniture" className="hover:text-crimson transition-colors">
                    {t.footerCatFurniture}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Alexandria Districts */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-tertiary">
                {t.footerColDistricts}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {ALEXANDRIA_DISTRICTS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setSelectedDistrict(d);
                      navigate('/');
                    }}
                    className="rounded-full border border-border-subtle bg-subtle px-2.5 py-1 text-[11px] font-medium text-muted hover:border-crimson hover:text-crimson transition-colors cursor-pointer"
                  >
                    {t.districts[d] || d}
                  </button>
                ))}
              </div>
            </div>

            {/* Support & Partnering */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-tertiary">
                {t.footerColSupport}
              </h3>
              <ul className="space-y-1.5 text-xs text-muted">
                <li>
                  <Link to="/price-index" className="hover:text-crimson transition-colors">
                    {t.footerLinkPrice}
                  </Link>
                </li>
                <li>
                  <Link to="/tracking" className="hover:text-crimson transition-colors">
                    {t.footerLinkTrack}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-crimson transition-colors">
                    {t.footerLinkAbout}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPartnerOpen(true)}
                    className="hover:text-crimson transition-colors cursor-pointer text-start"
                  >
                    {t.footerLinkBecomeSeller} / {t.footerLinkBecomeDriver}
                  </button>
                </li>
                <li>
                  <Link to="/#delivery" className="hover:text-crimson transition-colors">
                    {t.captain.gateTitle}
                  </Link>
                </li>
                <li>
                  <Link to="/#admin" className="hover:text-crimson transition-colors">
                    {t.admin.gateTitle}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-tertiary">
            <span>{t.footerTagline}</span>
            <span>{t.footerCopyrightReserved}</span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label={t.nav.mobileAria}
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border-subtle bg-surface/95 backdrop-blur-md"
      >
        <div className="grid grid-cols-5 h-16">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors',
                isActive ? 'text-crimson' : 'text-muted'
              )
            }
          >
            <Store className="h-4 w-4" />
            <span>{t.mobNav.showroom}</span>
          </NavLink>

          <NavLink
            to="/sell"
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors',
                isActive ? 'text-crimson' : 'text-muted'
              )
            }
          >
            <Sparkles className="h-4 w-4" />
            <span>{t.mobNav.sell}</span>
          </NavLink>

          <NavLink
            to="/tracking"
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors',
                isActive ? 'text-crimson' : 'text-muted'
              )
            }
          >
            <Truck className="h-4 w-4" />
            <span>{t.mobNav.track}</span>
          </NavLink>

          <NavLink
            to="/price-index"
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors',
                isActive ? 'text-crimson' : 'text-muted'
              )
            }
          >
            <BarChart3 className="h-4 w-4" />
            <span>{t.mobNav.prices}</span>
          </NavLink>

          <button
            type="button"
            onClick={handleAccountClick}
            className="flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-muted hover:text-crimson transition-colors cursor-pointer"
          >
            <UserIcon className="h-4 w-4" />
            <span>{t.mobNav.account}</span>
          </button>
        </div>
      </nav>

      {/* Global Overlays */}
      <CommandPalette />
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
      <PartnerKycDialog open={partnerOpen} onOpenChange={setPartnerOpen} />
    </div>
  );
}
