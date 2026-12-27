import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Camera,
  CheckCircle2,
  Copy,
  Lightbulb,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  Truck,
  Upload,
} from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { apiFetch, ApiError } from '@/lib/api';
import {
  ALEXANDRIA_DISTRICTS,
  CATEGORIES,
  cn,
  formatEGP,
} from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { GradeBadge, StatusPill } from '@/components/ui/Badge';
import { Tabs, TabsList, TabsPanel, TabsPanels, TabsTrigger } from '@/components/ui/Tabs';

interface UploadResponse {
  file_id: string;
  url: string;
  storage_mode?: string;
}

interface IntakeReceipt {
  item_id: string;
  status: string;
  triage_decision?: string;
  triage_notes?: string;
  confidence_score: number;
  condition_grade: string;
  detected_defects?: string[];
  category: string;
  brand_model: string;
  expected_resale_price: number;
  recommended_purchase_price?: number;
  seller_payout_cash?: number;
  commission_tier?: string;
  commission_rate?: number;
  commission_amount?: number;
  execution_time_ms?: number;
}

interface MarketingCopyResponse {
  facebook_marketplace: string;
  instagram_story: string;
  whatsapp_catalog: string;
  reservation_link?: string;
}

interface AutoReplyResponse {
  intent_detected: string;
  buyer_message: string;
  reply_text: string;
  response_time_ms?: number;
  reservation_link?: string;
}

interface SettleResponse {
  deal_id?: string;
  dispatch_id?: string;
  status?: string;
}

interface UploadedPhoto {
  url: string;
  name: string;
}

type SellerTierValue = 'everyday' | 'pro' | 'enterprise';

const TIER_MAP: Record<SellerTierValue, { rate: number; backendLabel: string }> = {
  everyday: { rate: 0.08, backendLabel: 'Everyday Seller' },
  pro: { rate: 0.05, backendLabel: 'Pro Trader' },
  enterprise: { rate: 0.03, backendLabel: 'Enterprise Merchant' },
};

export function SellerStudioPage() {
  const { t, lang, user, showToast } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [activeTab, setActiveTab] = useState<'studio' | 'growth'>('studio');
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1 fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [district, setDistrict] = useState<string>(ALEXANDRIA_DISTRICTS[2]);
  const [sellerPhone, setSellerPhone] = useState(user?.phone || '');
  const [sellerTier, setSellerTier] = useState<SellerTierValue>('everyday');

  // Step 2 fields
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [description, setDescription] = useState('');

  // Step 3 receipt & settlement
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSettling, setIsSettling] = useState(false);
  const [receipt, setReceipt] = useState<IntakeReceipt | null>(null);

  // Trader Growth Studio
  const [growthItemId, setGrowthItemId] = useState('');
  const [isGeneratingAd, setIsGeneratingAd] = useState(false);
  const [adCopy, setAdCopy] = useState<MarketingCopyResponse | null>(null);
  const [simMessage, setSimMessage] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simHistory, setSimHistory] = useState<
    Array<{ buyer: string; reply: string; intent: string }>
  >([]);

  // Prefill from ?category= & ?title=
  useEffect(() => {
    const qCat = searchParams.get('category');
    const qTitle = searchParams.get('title');
    if (qCat && (CATEGORIES as readonly string[]).includes(qCat)) {
      setCategory(qCat);
    }
    if (qTitle) {
      setTitle(qTitle);
    }
  }, [searchParams]);

  useEffect(() => {
    if (user?.phone && !sellerPhone) {
      setSellerPhone(user.phone);
    }
  }, [user?.phone, sellerPhone]);

  const effectiveItemId = useMemo(
    () => (growthItemId || receipt?.item_id || '').trim(),
    [growthItemId, receipt?.item_id]
  );

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const remaining = 4 - photos.length;
    if (remaining <= 0) {
      showToast(
        lang === 'ar' ? 'الحد الأقصى 4 صور للسلعة' : 'Maximum 4 photos allowed',
        'error'
      );
      return;
    }

    const selected = Array.from(fileList).slice(0, remaining);
    setIsUploading(true);
    try {
      const uploaded: UploadedPhoto[] = [];
      for (const file of selected) {
        const formData = new FormData();
        formData.append('file', file);
        const res = await apiFetch<UploadResponse>('/api/upload', {
          method: 'POST',
          body: formData,
        });
        uploaded.push({ url: res.url, name: file.name });
      }
      setPhotos((prev) => [...prev, ...uploaded]);
      showToast(
        lang === 'ar'
          ? `تم رفع ${uploaded.length} صورة بنجاح`
          : `Uploaded ${uploaded.length} photo(s)`,
        'success'
      );
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : String(err);
      showToast(msg, 'error');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleNextStep1 = () => {
    if (!title.trim() || !sellerPhone.trim()) {
      showToast(
        lang === 'ar'
          ? 'يرجى إدخال عنوان السلعة ورقم الهاتف'
          : 'Please enter item title and seller phone',
        'error'
      );
      return;
    }
    setStep(2);
  };

  const handleRunIntake = async () => {
    if (photos.length === 0) {
      showToast(
        lang === 'ar'
          ? 'يرجى رفع صورة واحدة على الأقل للسلعة'
          : 'Please upload at least 1 photo',
        'error'
      );
      return;
    }
    if (!description.trim()) {
      showToast(
        lang === 'ar'
          ? 'يرجى كتابة وصف واضح لحالة السلعة'
          : 'Please enter a condition description',
        'error'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await apiFetch<IntakeReceipt>('/api/intake', {
        method: 'POST',
        body: JSON.stringify({
          title: title.trim(),
          category,
          declared_category: category,
          district,
          description: description.trim(),
          seller_phone: sellerPhone.trim(),
          seller_tier: TIER_MAP[sellerTier].backendLabel,
          image_urls: photos.map((p) => p.url),
        }),
      });
      setReceipt(res);
      setGrowthItemId(res.item_id);
      setStep(3);
      showToast(
        lang === 'ar'
          ? 'تم الفحص والتسعير بنجاح!'
          : 'AI appraisal completed!',
        'success'
      );
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : String(err);
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAcceptAndDispatch = async () => {
    if (!receipt) return;
    setIsSettling(true);
    try {
      const buyoutOffer =
        receipt.recommended_purchase_price ??
        Math.round(receipt.expected_resale_price * 0.72);
      const res = await apiFetch<SettleResponse>('/api/settle', {
        method: 'POST',
        body: JSON.stringify({
          item_id: receipt.item_id,
          buyer_id: user?.id || sellerPhone.trim(),
          agreed_price: buyoutOffer,
          pickup_address: district,
          delivery_district: district,
        }),
      });
      showToast(
        lang === 'ar'
          ? 'تم قبول العرض واستدعاء كابتن الاستلام!'
          : 'Offer accepted & pickup captain dispatched!',
        'success'
      );
      const trackQuery = res.deal_id || res.dispatch_id || receipt.item_id;
      navigate(`/tracking?q=${encodeURIComponent(trackQuery)}`);
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : String(err);
      showToast(msg, 'error');
    } finally {
      setIsSettling(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setTitle('');
    setDescription('');
    setPhotos([]);
    setReceipt(null);
  };

  const handleGenerateAds = async () => {
    if (!effectiveItemId) {
      showToast(
        lang === 'ar'
          ? 'أدخل كود السلعة أو قم بتسعير سلعة أولاً'
          : 'Enter an Item ID or appraise an item first',
        'error'
      );
      return;
    }
    setIsGeneratingAd(true);
    try {
      const res = await apiFetch<MarketingCopyResponse>('/api/marketing/generate', {
        method: 'POST',
        body: JSON.stringify({ item_id: effectiveItemId }),
      });
      setAdCopy(res);
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : String(err);
      showToast(msg, 'error');
    } finally {
      setIsGeneratingAd(false);
    }
  };

  const handleSimulateReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveItemId || !simMessage.trim()) {
      showToast(
        lang === 'ar'
          ? 'أدخل كود السلعة ورسالة المشتري'
          : 'Enter an Item ID and buyer message',
        'error'
      );
      return;
    }
    const buyerMsg = simMessage.trim();
    setIsSimulating(true);
    try {
      const res = await apiFetch<AutoReplyResponse>('/api/autoreply', {
        method: 'POST',
        body: JSON.stringify({
          item_id: effectiveItemId,
          buyer_message: buyerMsg,
        }),
      });
      setSimHistory((prev) => [
        ...prev,
        {
          buyer: buyerMsg,
          reply: res.reply_text,
          intent: res.intent_detected,
        },
      ]);
      setSimMessage('');
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : String(err);
      showToast(msg, 'error');
    } finally {
      setIsSimulating(false);
    }
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(lang === 'ar' ? 'تم النسخ' : 'Copied to clipboard', 'success');
    } catch {
      showToast(lang === 'ar' ? 'تعذر النسخ' : 'Copy failed', 'error');
    }
  };

  const buyoutOffer = receipt
    ? receipt.seller_payout_cash ??
      receipt.recommended_purchase_price ??
      Math.round(receipt.expected_resale_price * 0.72)
    : 0;
  const commissionAmount = receipt
    ? receipt.commission_amount ??
      Math.round(receipt.expected_resale_price * (receipt.commission_rate ?? TIER_MAP[sellerTier].rate))
    : 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:py-8 space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold text-ink">
          {t.seller.pageTitle}
        </h1>
        <p className="text-sm md:text-base text-muted">{t.seller.pageSubtitle}</p>
      </header>

      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as 'studio' | 'growth')}
      >
        <TabsList>
          <TabsTrigger value="studio">
            <Sparkles className="h-4 w-4" />
            {lang === 'ar' ? 'استوديو التسعير الذكي' : 'AI Appraisal Studio'}
          </TabsTrigger>
          <TabsTrigger value="growth">
            <MessageSquare className="h-4 w-4" />
            {lang === 'ar' ? 'استوديو نمو التجار' : 'Trader Growth Studio'}
          </TabsTrigger>
        </TabsList>

        <TabsPanels className="mt-5">
          <TabsPanel value="studio" className="space-y-6">
            {/* 3-Step Indicator */}
            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-border-subtle bg-surface p-2">
              {[
                { num: 1 as const, label: t.seller.step1 },
                { num: 2 as const, label: t.seller.step2 },
                { num: 3 as const, label: t.seller.step3 },
              ].map((s) => {
                const active = step === s.num;
                const completed = step > s.num;
                return (
                  <div
                    key={s.num}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs md:text-sm font-bold transition-colors',
                      active && 'bg-crimson text-white shadow-sm',
                      completed && 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
                      !active && !completed && 'text-muted'
                    )}
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current text-[11px]">
                      {completed ? '✓' : s.num}
                    </span>
                    <span className="truncate">{s.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 rounded-2xl border border-border-subtle bg-surface p-5 md:p-6 shadow-sm">
                {step === 1 && (
                  <div className="space-y-4">
                    <h2 className="text-lg font-extrabold text-ink">
                      {t.seller.step1Heading}
                    </h2>

                    <div className="space-y-1.5">
                      <label className="block text-sm font-semibold text-ink">
                        {t.seller.titleLabel}
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder={t.seller.titlePlaceholder}
                        className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-crimson focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-ink">
                          {t.seller.categoryLabel}
                        </label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                        >
                          <option value="Appliances">{t.seller.catAppliances}</option>
                          <option value="Electronics">{t.seller.catElectronics}</option>
                          <option value="Furniture">{t.seller.catFurniture}</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-ink">
                          {t.seller.districtLabel}
                        </label>
                        <select
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                        >
                          {ALEXANDRIA_DISTRICTS.map((d) => (
                            <option key={d} value={d}>
                              {t.districts[d] || d}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-ink">
                          {t.seller.phoneLabel}
                        </label>
                        <input
                          type="tel"
                          value={sellerPhone}
                          onChange={(e) => setSellerPhone(e.target.value)}
                          placeholder="010xxxxxxxx"
                          className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-crimson focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-ink">
                          {t.seller.tierLabel}
                        </label>
                        <select
                          value={sellerTier}
                          onChange={(e) => setSellerTier(e.target.value as SellerTierValue)}
                          className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                        >
                          <option value="everyday">{t.seller.tierEveryday}</option>
                          <option value="pro">{t.seller.tierPro}</option>
                          <option value="enterprise">{t.seller.tierEnterprise}</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <Button onClick={handleNextStep1}>{t.common.nextStep}</Button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h2 className="text-lg font-extrabold text-ink">
                      {t.seller.step2Heading}
                    </h2>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-ink">
                        {t.seller.photosLabel}
                      </label>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => handleFilesSelected(e.target.files)}
                      />

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading || photos.length >= 4}
                        aria-label={t.seller.dropZoneAria}
                        className="w-full rounded-2xl border-2 border-dashed border-border-strong bg-bg p-6 text-center hover:border-crimson transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <div className="flex flex-col items-center gap-2">
                          {isUploading ? (
                            <Loader2 className="h-8 w-8 animate-spin text-crimson" />
                          ) : (
                            <Upload className="h-8 w-8 text-crimson" />
                          )}
                          <p className="text-sm font-bold text-ink">{t.seller.dropTitle}</p>
                          <p className="text-xs text-muted">{t.seller.dropSub}</p>
                        </div>
                      </button>

                      {photos.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                          {photos.map((photo, idx) => (
                            <div
                              key={`${photo.url}-${idx}`}
                              className="relative group rounded-xl overflow-hidden border border-border-subtle bg-subtle aspect-square"
                            >
                              <img
                                src={photo.url}
                                alt={photo.name}
                                className="h-full w-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => removePhoto(idx)}
                                aria-label="Remove photo"
                                className="absolute top-1.5 end-1.5 rounded-lg bg-black/70 p-1.5 text-white hover:bg-red-600 transition-colors cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-sm font-semibold text-ink">
                        {t.seller.descLabel}
                      </label>
                      <textarea
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder={t.seller.descPlaceholder}
                        className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-crimson focus:outline-none"
                      />
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-3">
                      <Button variant="outline" onClick={() => setStep(1)}>
                        {t.common.prevStep}
                      </Button>
                      <Button onClick={handleRunIntake} disabled={isSubmitting || isUploading}>
                        {isSubmitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Camera className="h-4 w-4" />
                        )}
                        {t.seller.submitBtn}
                      </Button>
                    </div>
                  </div>
                )}

                {step === 3 && receipt && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-crimson">
                          {t.seller.receiptEyebrow}
                        </p>
                        <h2 className="text-xl font-extrabold text-ink">
                          #{receipt.item_id} — {receipt.brand_model}
                        </h2>
                      </div>
                      <StatusPill status={receipt.status} />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-border-subtle bg-bg p-4 text-sm">
                      <div>
                        <span className="text-muted block text-xs">
                          {t.seller.recCatModel}
                        </span>
                        <span className="font-bold text-ink">
                          {receipt.category} • {receipt.brand_model}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted block text-xs">{t.seller.recGrade}</span>
                        <div className="mt-0.5">
                          <GradeBadge grade={receipt.condition_grade} />
                        </div>
                      </div>
                      <div>
                        <span className="text-muted block text-xs">
                          {t.seller.recConfidence}
                        </span>
                        <span className="font-bold text-ink">
                          {Math.round((receipt.confidence_score || 0) * 100)}%
                        </span>
                      </div>
                      <div>
                        <span className="text-muted block text-xs">{t.seller.recDefects}</span>
                        <span className="font-medium text-ink">
                          {receipt.detected_defects && receipt.detected_defects.length > 0
                            ? receipt.detected_defects.join('، ')
                            : t.showroom.cleanDefect}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted block text-xs">{t.seller.recResale}</span>
                        <span className="font-extrabold text-ink">
                          {formatEGP(receipt.expected_resale_price, lang)}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted block text-xs">
                          {t.seller.recCommission}
                        </span>
                        <span className="font-bold text-ink">
                          {formatEGP(commissionAmount, lang)} (
                          {Math.round(
                            (receipt.commission_rate ?? TIER_MAP[sellerTier].rate) * 100
                          )}
                          %)
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                          {t.seller.recPayoutTitle}
                        </p>
                        <p className="text-xs text-muted">{t.seller.recPayoutSub}</p>
                      </div>
                      <p className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
                        {formatEGP(buyoutOffer, lang)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Button
                        onClick={handleAcceptAndDispatch}
                        disabled={isSettling}
                        className="flex-1"
                      >
                        {isSettling ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Truck className="h-4 w-4" />
                        )}
                        {t.seller.acceptQuoteBtn}
                      </Button>
                      <Button variant="outline" onClick={handleReset}>
                        <RotateCcw className="h-4 w-4" />
                        {t.seller.resetBtn}
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Tips Sidebar */}
              <aside className="rounded-2xl border border-border-subtle bg-surface p-5 space-y-3 h-fit">
                <div className="flex items-center gap-2 text-ink font-extrabold">
                  <Lightbulb className="h-5 w-5 text-amber-500" />
                  <h3>{t.seller.tipsTitle}</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-muted">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                    <span>{t.seller.tip1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                    <span>{t.seller.tip2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                    <span>{t.seller.tip3}</span>
                  </li>
                </ul>
              </aside>
            </div>
          </TabsPanel>

          <TabsPanel value="growth" className="space-y-6">
            <div className="rounded-2xl border border-border-subtle bg-surface p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                <div className="flex-1 space-y-1.5">
                  <label className="block text-sm font-semibold text-ink">
                    {lang === 'ar' ? 'كود السلعة (Item ID)' : 'Item ID'}
                  </label>
                  <input
                    type="text"
                    value={growthItemId}
                    onChange={(e) => setGrowthItemId(e.target.value)}
                    placeholder="AF-1001"
                    className="w-full rounded-xl border border-border-strong bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-crimson focus:outline-none"
                  />
                </div>
                <Button onClick={handleGenerateAds} disabled={isGeneratingAd}>
                  {isGeneratingAd ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  {t.trader.adGenBtn}
                </Button>
              </div>
              <p className="text-xs text-muted">{t.trader.adGenSub}</p>
            </div>

            {adCopy && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { title: t.trader.adFbTitle, text: adCopy.facebook_marketplace },
                  { title: t.trader.adIgTitle, text: adCopy.instagram_story },
                  { title: t.trader.adWaTitle, text: adCopy.whatsapp_catalog },
                ].map((block) => (
                  <div
                    key={block.title}
                    className="rounded-2xl border border-border-subtle bg-surface p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-ink">{block.title}</h3>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyText(block.text)}
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <pre className="whitespace-pre-wrap text-xs text-muted font-sans flex-1">
                      {block.text}
                    </pre>
                  </div>
                ))}
              </div>
            )}

            {/* Anti-Haggling Auto-Reply Simulator */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-5 space-y-4">
              <div>
                <h2 className="text-lg font-extrabold text-ink">{t.trader.simTitle}</h2>
                <p className="text-sm text-muted">{t.trader.simSub}</p>
              </div>

              <form onSubmit={handleSimulateReply} className="flex gap-2">
                <input
                  type="text"
                  value={simMessage}
                  onChange={(e) => setSimMessage(e.target.value)}
                  placeholder={t.trader.simInputPlaceholder}
                  className="flex-1 rounded-xl border border-border-strong bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-crimson focus:outline-none"
                />
                <Button type="submit" disabled={isSimulating}>
                  {isSimulating ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {t.common.send}
                </Button>
              </form>

              {simHistory.length > 0 && (
                <div className="space-y-3 pt-2">
                  {simHistory.map((entry, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-border-subtle bg-bg p-3.5 space-y-2 text-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-ink">{entry.buyer}</span>
                        <StatusPill status={entry.intent} />
                      </div>
                      <p className="text-muted whitespace-pre-wrap">{entry.reply}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsPanel>
        </TabsPanels>
      </Tabs>
    </div>
  );
}

export default SellerStudioPage;
