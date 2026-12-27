import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimateUIProvider } from '@animate-ui/react/provider';
import { AnimatePresence, motion } from 'motion/react';
import {
  ReducedMotionConfig,
  blur,
  scale,
  spring,
  transition,
  useShouldReduceMotion,
  useTempoTransition,
} from '@animate-ui/react/utils/motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { getDict } from '@/lib/i18n';
import type { User } from '@/lib/types';
import { safeParseJSON, STORAGE_KEYS, type Lang, type Theme } from '@/lib/utils';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

interface AppContextValue {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: ReturnType<typeof getDict>;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  user: User | null;
  token: string;
  setSession: (user: User, token: string) => void;
  clearSession: () => void;
  favorites: string[];
  toggleFavorite: (itemId: string) => void;
  isFavorite: (itemId: string) => boolean;
  selectedDistrict: string;
  setSelectedDistrict: (district: string) => void;
  isOffline: boolean;
  showToast: (message: string, type?: ToastType) => void;
  cmdOpen: boolean;
  setCmdOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const AppContext = createContext<AppContextValue | null>(null);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function ToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  const reduce = useShouldReduceMotion();
  const enterTransition = useTempoTransition(spring.toast);
  const dismissTransition = useTempoTransition(transition.dismiss);

  return (
    <div
      className="fixed bottom-20 md:bottom-5 inset-x-4 md:inset-x-auto md:end-5 z-[90] flex flex-col gap-2 pointer-events-none max-w-sm"
      role="region"
      aria-live="polite"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{
              opacity: 0,
              y: reduce ? 0 : 16,
              scale: reduce ? 1 : scale.toast,
              filter: blur.surface,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
              transition: enterTransition,
            }}
            exit={{
              opacity: 0,
              scale: reduce ? 1 : scale.toast,
              filter: blur.surface,
              transition: dismissTransition,
            }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-border-subtle bg-surface px-4 py-3 text-sm font-medium text-ink shadow-lg"
          >
            {toast.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />}
            {toast.type === 'error' && <AlertCircle className="h-4 w-4 shrink-0 text-crimson" />}
            {toast.type === 'info' && <Info className="h-4 w-4 shrink-0 text-blue-500" />}
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="rounded-md p-1 text-muted hover:bg-subtle hover:text-ink transition-colors"
              aria-label="Dismiss"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'en' ? 'en' : 'ar';
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [user, setUser] = useState<User | null>(() => {
    const u = safeParseJSON<User | null>(localStorage.getItem(STORAGE_KEYS.user), null);
    const tok = localStorage.getItem(STORAGE_KEYS.token) || '';
    return u && tok ? u : null;
  });

  const [token, setToken] = useState<string>(() => localStorage.getItem(STORAGE_KEYS.token) || '');

  const [favorites, setFavorites] = useState<string[]>(() =>
    safeParseJSON<string[]>(localStorage.getItem(STORAGE_KEYS.favorites), [])
  );

  const [selectedDistrict, setSelectedDistrictState] = useState<string>(
    () => localStorage.getItem(STORAGE_KEYS.district) || 'All'
  );

  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [cmdOpen, setCmdOpen] = useState(false);

  const dir: 'rtl' | 'ltr' = lang === 'en' ? 'ltr' : 'rtl';

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = dir;
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  }, [lang, dir]);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'ar' ? 'en' : 'ar')), []);
  const setTheme = useCallback((next: Theme) => setThemeState(next), []);
  const toggleTheme = useCallback(() => setThemeState((prev) => (prev === 'light' ? 'dark' : 'light')), []);

  const setSession = useCallback((nextUser: User, nextToken: string) => {
    setUser(nextUser);
    setToken(nextToken);
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(nextUser));
    localStorage.setItem(STORAGE_KEYS.token, nextToken);
  }, []);

  const clearSession = useCallback(() => {
    setUser(null);
    setToken('');
    localStorage.removeItem(STORAGE_KEYS.user);
    localStorage.removeItem(STORAGE_KEYS.token);
  }, []);

  const toggleFavorite = useCallback((itemId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId];
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(next));
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (itemId: string) => favorites.includes(itemId),
    [favorites]
  );

  const setSelectedDistrict = useCallback((district: string) => {
    setSelectedDistrictState(district);
    localStorage.setItem(STORAGE_KEYS.district, district);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const t = useMemo(() => getDict(lang), [lang]);

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      dir,
      setLang,
      toggleLang,
      t,
      theme,
      setTheme,
      toggleTheme,
      user,
      token,
      setSession,
      clearSession,
      favorites,
      toggleFavorite,
      isFavorite,
      selectedDistrict,
      setSelectedDistrict,
      isOffline,
      showToast,
      cmdOpen,
      setCmdOpen,
    }),
    [
      lang,
      dir,
      setLang,
      toggleLang,
      t,
      theme,
      setTheme,
      toggleTheme,
      user,
      token,
      setSession,
      clearSession,
      favorites,
      toggleFavorite,
      isFavorite,
      selectedDistrict,
      setSelectedDistrict,
      isOffline,
      showToast,
      cmdOpen,
    ]
  );

  return (
    <QueryClientProvider client={queryClient}>
      <AnimateUIProvider tempo={1}>
        <ReducedMotionConfig>
          <AppContext.Provider value={value}>
            {children}
            <ToastViewport toasts={toasts} onDismiss={dismissToast} />
          </AppContext.Provider>
        </ReducedMotionConfig>
      </AnimateUIProvider>
    </QueryClientProvider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProviders');
  return ctx;
}
