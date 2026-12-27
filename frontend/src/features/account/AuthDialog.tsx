import React, { useState } from 'react';
import { Loader2, LogIn, UserPlus } from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { apiFetch, ApiError } from '@/lib/api';
import type { User } from '@/lib/types';
import { ALEXANDRIA_DISTRICTS } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/Dialog';
import { Tabs, TabsList, TabsPanel, TabsPanels, TabsTrigger } from '@/components/ui/Tabs';

export interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTab?: 'login' | 'register';
}

interface AuthResponse {
  token: string;
  user: User & { name?: string };
}

function normalizeUser(raw: AuthResponse['user']): User {
  return {
    ...raw,
    full_name: raw.full_name || raw.name || raw.username || 'User',
  };
}

export function AuthDialog({
  open,
  onOpenChange,
  defaultTab = 'login',
}: AuthDialogProps) {
  const { t, lang, setSession, showToast } = useApp();
  const [tab, setTab] = useState<'login' | 'register'>(defaultTab);
  const [loading, setLoading] = useState(false);

  // Login state
  const [identifier, setIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register state
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState<string>(ALEXANDRIA_DISTRICTS[2]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !loginPassword) {
      showToast(
        lang === 'ar'
          ? 'يرجى إدخال البريد/اسم المستخدم وكلمة المرور'
          : 'Please enter identifier and password',
        'error'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await apiFetch<AuthResponse>('/api/auth/login', {
        method: 'POST',
        authScope: 'none',
        body: JSON.stringify({
          login_type: 'standard',
          username_or_email: identifier.trim(),
          password: loginPassword,
        }),
      });
      setSession(normalizeUser(res.user), res.token);
      showToast(
        lang === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'Signed in successfully',
        'success'
      );
      onOpenChange(false);
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : String(err);
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleDemo = async () => {
    setLoading(true);
    try {
      const res = await apiFetch<AuthResponse>('/api/auth/login', {
        method: 'POST',
        authScope: 'none',
        body: JSON.stringify({
          login_type: 'google',
          is_google: true,
        }),
      });
      setSession(normalizeUser(res.user), res.token);
      showToast(
        lang === 'ar' ? 'تم الدخول بحساب Google بنجاح' : 'Signed in with Google',
        'success'
      );
      onOpenChange(false);
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : String(err);
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const derivedUsername =
      username.trim() || email.trim().split('@')[0] || '';
    if (!fullName.trim() || !email.trim() || !derivedUsername || !regPassword) {
      showToast(
        lang === 'ar'
          ? 'يرجى ملء جميع الحقول المطلوبة'
          : 'Please fill all required fields',
        'error'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await apiFetch<AuthResponse>('/api/auth/register', {
        method: 'POST',
        authScope: 'none',
        body: JSON.stringify({
          name: fullName.trim(),
          username: derivedUsername,
          email: email.trim(),
          password: regPassword,
          phone: phone.trim() || '01000000000',
          district,
        }),
      });
      setSession(normalizeUser(res.user), res.token);
      showToast(
        lang === 'ar' ? 'تم إنشاء الحساب بنجاح' : 'Account created successfully',
        'success'
      );
      onOpenChange(false);
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : String(err);
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {tab === 'login' ? t.authHeadingLogin : t.authHeadingRegister}
          </DialogTitle>
          <DialogDescription>{t.authSubheading}</DialogDescription>
        </DialogHeader>

        <Tabs value={tab} onValueChange={(v) => setTab(v as 'login' | 'register')}>
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="login">{t.authTabLogin}</TabsTrigger>
            <TabsTrigger value="register">{t.authTabRegister}</TabsTrigger>
          </TabsList>

          <TabsPanels className="mt-4">
            <TabsPanel value="login" className="space-y-4">
              <Button
                variant="outline"
                className="w-full"
                onClick={handleGoogleDemo}
                disabled={loading}
              >
                {t.authGoogleBtn}
              </Button>

              <div className="relative text-center text-xs text-muted">
                <span className="bg-surface px-2 relative z-10">{t.authDivider}</span>
                <div className="absolute inset-x-0 top-1/2 border-t border-border-subtle" />
              </div>

              <form onSubmit={handleLogin} className="space-y-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-ink">
                    {t.authEmail}
                  </label>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="user@example.com"
                    className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-ink">
                    {t.authPassword}
                  </label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <LogIn className="h-4 w-4" />
                  )}
                  {t.authSubmitLogin}
                </Button>
              </form>
            </TabsPanel>

            <TabsPanel value="register">
              <form onSubmit={handleRegister} className="space-y-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-ink">
                    {t.authFullName}
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-ink">
                      {lang === 'ar' ? 'اسم المستخدم *' : 'Username *'}
                    </label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="alex_user"
                      className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-ink">
                      {lang === 'ar' ? 'البريد الإلكتروني *' : 'Email *'}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-ink">
                      {lang === 'ar' ? 'رقم الهاتف' : 'Phone'}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010xxxxxxxx"
                      className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-ink">
                      {lang === 'ar' ? 'الحي بالإسكندرية' : 'District'}
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                    >
                      {ALEXANDRIA_DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {t.districts[d] || d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-ink">
                    {t.authPassword}
                  </label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <UserPlus className="h-4 w-4" />
                  )}
                  {t.authSubmitRegister}
                </Button>
              </form>
            </TabsPanel>
          </TabsPanels>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

export default AuthDialog;
