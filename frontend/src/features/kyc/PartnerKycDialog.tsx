import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, ShieldCheck, Store, Truck } from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { apiFetch, ApiError } from '@/lib/api';
import type { KycApplication } from '@/lib/types';
import { ALEXANDRIA_DISTRICTS, cn, STORAGE_KEYS } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/Dialog';

export type PartnerKycMode = 'choose' | 'seller' | 'driver';

export interface PartnerKycDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialMode?: PartnerKycMode;
}

interface ApplyResponse {
  success?: boolean;
  id?: string;
  application_id?: string;
  user_id?: string;
  status?: KycApplication['status'];
  message?: string;
}

export function PartnerKycDialog({
  open,
  onOpenChange,
  initialMode = 'choose',
}: PartnerKycDialogProps) {
  const { t, lang, user, showToast } = useApp();
  const [mode, setMode] = useState<PartnerKycMode>(initialMode);
  const [step, setStep] = useState<1 | 2>(1);
  const [submitting, setSubmitting] = useState(false);

  // Shared Step 1 fields
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [nationalId, setNationalId] = useState('');
  const [district, setDistrict] = useState<string>(
    user?.district && (ALEXANDRIA_DISTRICTS as readonly string[]).includes(user.district)
      ? user.district
      : ALEXANDRIA_DISTRICTS[2]
  );

  // Seller Step 2 fields
  const [shopName, setShopName] = useState('');
  const [businessType, setBusinessType] = useState<'individual' | 'workshop' | 'showroom'>('individual');
  const [tier, setTier] = useState('Everyday Seller');
  const [payoutAccount, setPayoutAccount] = useState('');
  const [sellerAgreed, setSellerAgreed] = useState(false);

  // Driver Step 2 fields
  const [vehicleType, setVehicleType] = useState<'pickup' | 'van' | 'motorcycle'>('pickup');
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [consentLocation, setConsentLocation] = useState(false);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setStep(1);
      if (user?.full_name && !fullName) setFullName(user.full_name);
      if (user?.phone && !phone) setPhone(user.phone);
    }
  }, [open, initialMode, user?.full_name, user?.phone]);

  const handleStep1Next = () => {
    if (!fullName.trim() || !phone.trim() || !nationalId.trim()) {
      showToast(
        lang === 'ar'
          ? 'يرجى استكمال الاسم والهاتف والرقم القومي'
          : 'Please complete name, phone, and national ID',
        'error'
      );
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'choose') return;

    if (mode === 'seller') {
      if (!shopName.trim() || !payoutAccount.trim()) {
        showToast(
          lang === 'ar'
            ? 'يرجى إدخال اسم النشاط وحساب الاستلام'
            : 'Please enter shop name and payout account',
          'error'
        );
        return;
      }
      if (!sellerAgreed) {
        showToast(
          lang === 'ar'
            ? 'يرجى الموافقة على سياسة الأسعار القطعية'
            : 'Please agree to the fixed-price policy',
          'error'
        );
        return;
      }
    }

    if (mode === 'driver') {
      if (!vehiclePlate.trim() || !licenseNumber.trim()) {
        showToast(
          lang === 'ar'
            ? 'يرجى إدخال رقم اللوحة ورخصة القيادة'
            : 'Please enter vehicle plate and license number',
          'error'
        );
        return;
      }
      if (!consentLocation) {
        showToast(
          lang === 'ar'
            ? 'موافقة مشاركة الموقع المباشر (GPS) إلزامية للكباتن'
            : 'Live GPS location consent is mandatory for drivers',
          'error'
        );
        return;
      }
    }

    setSubmitting(true);
    try {
      const payload =
        mode === 'seller'
          ? {
              user_id: user?.id,
              role: 'seller',
              name: fullName.trim(),
              phone: phone.trim(),
              district,
              national_id: nationalId.trim(),
              shop_name: shopName.trim(),
              business_type: businessType,
              tier,
              payout_account: payoutAccount.trim(),
            }
          : {
              user_id: user?.id,
              role: 'driver',
              name: fullName.trim(),
              phone: phone.trim(),
              district,
              national_id: nationalId.trim(),
              vehicle_type: vehicleType,
              vehicle_plate: vehiclePlate.trim(),
              license_number: licenseNumber.trim(),
              coverage_districts: [district],
              consent_location: true,
            };

      const res = await apiFetch<ApplyResponse>('/api/applications/apply', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (res.user_id) {
        localStorage.setItem(STORAGE_KEYS.pendingAppUserId, res.user_id);
      }
      const appId = res.application_id || res.id;
      if (appId) {
        localStorage.setItem('antifesal_pending_app_id', appId);
      }

      showToast(
        res.message ||
          (lang === 'ar'
            ? 'تم إرسال طلبك بنجاح!'
            : 'Application submitted successfully!'),
        'success'
      );
      onOpenChange(false);
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : String(err);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const isSeller = mode === 'seller';
  const copy = isSeller ? t.kycSeller : t.kycDriver;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {mode === 'choose' ? t.partner.title : copy.title}
          </DialogTitle>
          <DialogDescription>
            {mode === 'choose' ? t.partner.subtitle : copy.subtitle}
          </DialogDescription>
        </DialogHeader>

        {mode === 'choose' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl border border-border-subtle bg-bg p-4 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-crimson-light text-crimson">
                  <Store className="h-5 w-5" />
                </div>
                <h3 className="font-extrabold text-ink">{t.partner.sellerTitle}</h3>
                <p className="text-xs text-muted leading-relaxed">
                  {t.partner.sellerDesc}
                </p>
              </div>
              <Button
                onClick={() => {
                  setMode('seller');
                  setStep(1);
                }}
              >
                {t.partner.sellerBtn}
              </Button>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-bg p-4 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Truck className="h-5 w-5" />
                </div>
                <h3 className="font-extrabold text-ink">{t.partner.driverTitle}</h3>
                <p className="text-xs text-muted leading-relaxed">
                  {t.partner.driverDesc}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  setMode('driver');
                  setStep(1);
                }}
              >
                {t.partner.driverBtn}
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 2-Step Bar */}
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-subtle p-1">
              {[
                { num: 1 as const, label: copy.step1 },
                { num: 2 as const, label: copy.step2 },
              ].map((s) => (
                <div
                  key={s.num}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-center text-xs font-bold transition-colors',
                    step === s.num ? 'bg-surface text-ink shadow-sm' : 'text-muted'
                  )}
                >
                  {s.label}
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-ink">
                    {copy.nameLabel}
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
                      {copy.phoneLabel}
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
                      {copy.nidLabel}
                    </label>
                    <input
                      type="text"
                      value={nationalId}
                      onChange={(e) => setNationalId(e.target.value)}
                      placeholder="29xxxxxxxxxxxx"
                      className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-ink">
                    {copy.districtLabel}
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

                <div className="pt-2 flex items-center justify-between">
                  <Button
                    variant="ghost"
                    onClick={() => setMode('choose')}
                  >
                    {t.common.prevStep}
                  </Button>
                  <Button onClick={handleStep1Next}>{t.common.nextStep}</Button>
                </div>
              </div>
            )}

            {step === 2 && isSeller && (
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-ink">
                    {t.kycSeller.shopLabel}
                  </label>
                  <input
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-ink">
                      {t.kycSeller.bTypeLabel}
                    </label>
                    <select
                      value={businessType}
                      onChange={(e) =>
                        setBusinessType(
                          e.target.value as 'individual' | 'workshop' | 'showroom'
                        )
                      }
                      className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                    >
                      <option value="individual">
                        {lang === 'ar' ? 'فردي' : 'Individual'}
                      </option>
                      <option value="workshop">
                        {lang === 'ar' ? 'ورشة' : 'Workshop'}
                      </option>
                      <option value="showroom">
                        {lang === 'ar' ? 'معرض' : 'Showroom'}
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-ink">
                      {t.kycSeller.tierLabel}
                    </label>
                    <select
                      value={tier}
                      onChange={(e) => setTier(e.target.value)}
                      className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                    >
                      <option value="Everyday Seller">{t.seller.tierEveryday}</option>
                      <option value="Pro Trader">{t.seller.tierPro}</option>
                      <option value="Enterprise Merchant">{t.seller.tierEnterprise}</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-ink">
                    {t.kycSeller.payoutLabel}
                  </label>
                  <input
                    type="text"
                    value={payoutAccount}
                    onChange={(e) => setPayoutAccount(e.target.value)}
                    placeholder="010xxxxxxxx / IBAN"
                    className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-bg p-3 text-xs text-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sellerAgreed}
                    onChange={(e) => setSellerAgreed(e.target.checked)}
                    className="mt-0.5 accent-crimson"
                  />
                  <span>{t.kycSeller.agreeText}</span>
                </label>

                <div className="pt-2 flex items-center justify-between">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    {t.common.prevStep}
                  </Button>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ShieldCheck className="h-4 w-4" />
                    )}
                    {t.kycSeller.submitBtn}
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && !isSeller && (
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-ink">
                    {t.kycDriver.vehicleLabel}
                  </label>
                  <select
                    value={vehicleType}
                    onChange={(e) =>
                      setVehicleType(
                        e.target.value as 'pickup' | 'van' | 'motorcycle'
                      )
                    }
                    className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                  >
                    <option value="pickup">
                      {lang === 'ar' ? 'ربع نقل (Pickup)' : 'Pickup Truck'}
                    </option>
                    <option value="van">
                      {lang === 'ar' ? 'فان (Van)' : 'Delivery Van'}
                    </option>
                    <option value="motorcycle">
                      {lang === 'ar' ? 'موتوسيكل' : 'Motorcycle'}
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-ink">
                      {t.kycDriver.plateLabel}
                    </label>
                    <input
                      type="text"
                      value={vehiclePlate}
                      onChange={(e) => setVehiclePlate(e.target.value)}
                      placeholder="س هـ م 1234"
                      className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-ink">
                      {t.kycDriver.licenseLabel}
                    </label>
                    <input
                      type="text"
                      value={licenseNumber}
                      onChange={(e) => setLicenseNumber(e.target.value)}
                      className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentLocation}
                    onChange={(e) => setConsentLocation(e.target.checked)}
                    className="mt-0.5 accent-crimson"
                  />
                  <span>{t.kycDriver.gpsConsentText}</span>
                </label>

                <div className="pt-2 flex items-center justify-between">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    {t.common.prevStep}
                  </Button>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4" />
                    )}
                    {t.kycDriver.submitBtn}
                  </Button>
                </div>
              </div>
            )}
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default PartnerKycDialog;
