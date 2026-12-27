import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Loader2, MapPin, Phone, ShieldCheck, Truck } from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { apiFetch, ApiError } from '@/lib/api';
import type { Item } from '@/lib/types';
import { ALEXANDRIA_DISTRICTS, formatEGP } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/Dialog';

export interface ReserveDialogProps {
  item: Item | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface SettleResponse {
  deal_id: string;
  dispatch_id?: string;
  status?: string;
}

type InspectionWindow = 'asap' | 'evening' | 'tomorrow';

export function ReserveDialog({ item, open, onOpenChange }: ReserveDialogProps) {
  const { t, lang, user, selectedDistrict, showToast } = useApp();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [buyerPhone, setBuyerPhone] = useState(user?.phone || '');
  const [deliveryDistrict, setDeliveryDistrict] = useState<string>(ALEXANDRIA_DISTRICTS[0]);
  const [inspectionWindow, setInspectionWindow] = useState<InspectionWindow>('asap');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!open) return;
    setFormError('');
    setBuyerPhone(user?.phone || '');
    const initialDistrict =
      user?.district && ALEXANDRIA_DISTRICTS.includes(user.district as (typeof ALEXANDRIA_DISTRICTS)[number])
        ? user.district
        : selectedDistrict !== 'All'
        ? selectedDistrict
        : item?.district || ALEXANDRIA_DISTRICTS[0];
    setDeliveryDistrict(initialDistrict);
  }, [open, user?.phone, user?.district, selectedDistrict, item?.district]);

  const mutation = useMutation({
    mutationFn: async () => {
      if (!item) throw new Error('No item selected');
      return apiFetch<SettleResponse>('/api/settle', {
        method: 'POST',
        body: JSON.stringify({
          item_id: item.item_id,
          buyer_id: buyerPhone.trim(),
          buyer_phone: buyerPhone.trim(),
          delivery_district: deliveryDistrict,
          delivery_address: deliveryAddress.trim(),
          inspection_window: inspectionWindow,
        }),
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      const dealId = data.deal_id;
      showToast(
        lang === 'en'
          ? `Reserved! Deal ID: ${dealId}`
          : `تم الحجز بنجاح! كود الصفقة: ${dealId}`,
        'success'
      );
      onOpenChange(false);
      navigate(`/tracking?q=${encodeURIComponent(dealId)}`);
    },
    onError: (err) => {
      const msg =
        err instanceof ApiError
          ? err.detail
          : err instanceof Error
          ? err.message
          : lang === 'en'
          ? 'Reservation failed. Please try again.'
          : 'تعذر إتمام الحجز. حاول مرة أخرى.';
      setFormError(msg);
      showToast(msg, 'error');
    },
  });

  if (!item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!buyerPhone.trim() || buyerPhone.trim().length < 8) {
      setFormError(
        lang === 'en' ? 'Please enter a valid phone number.' : 'يرجى إدخال رقم هاتف صحيح.'
      );
      return;
    }
    if (!deliveryAddress.trim()) {
      setFormError(
        lang === 'en'
          ? 'Please enter your detailed delivery address.'
          : 'يرجى إدخال عنوان التوصيل بالتفصيل.'
      );
      return;
    }
    mutation.mutate();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{t.reserve.title}</DialogTitle>
          <DialogDescription>{t.reserve.subtitle}</DialogDescription>
        </DialogHeader>

        {/* Item Summary */}
        <div className="mb-4 rounded-xl border border-border-subtle bg-subtle/60 p-3.5 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-muted">{t.reserve.itemLabel}</span>
            <span className="font-bold text-ink truncate max-w-[240px]">{item.title}</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-muted">{t.reserve.priceLabel}</span>
            <span className="text-base font-extrabold text-crimson">
              {formatEGP(item.resale_price, lang)}
            </span>
          </div>
          <div className="flex items-center gap-1.5 pt-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>{t.specsDeliveryVal}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Buyer Phone */}
          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-xs font-bold text-ink">
              <Phone className="h-3.5 w-3.5 text-crimson" />
              {t.reserve.phoneLabel}
            </label>
            <input
              type="tel"
              required
              value={buyerPhone}
              onChange={(e) => setBuyerPhone(e.target.value)}
              placeholder="01012345678"
              className="h-10 w-full rounded-xl border border-border-strong bg-surface px-3 text-sm text-ink focus:border-crimson focus:outline-none"
            />
          </div>

          {/* Alexandria District */}
          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-xs font-bold text-ink">
              <MapPin className="h-3.5 w-3.5 text-crimson" />
              {t.reserve.districtLabel}
            </label>
            <select
              value={deliveryDistrict}
              onChange={(e) => setDeliveryDistrict(e.target.value)}
              className="h-10 w-full rounded-xl border border-border-strong bg-surface px-3 text-sm text-ink focus:border-crimson focus:outline-none"
            >
              {ALEXANDRIA_DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>
                  {t.districts[dist] || dist}
                </option>
              ))}
            </select>
          </div>

          {/* Inspection Window */}
          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-xs font-bold text-ink">
              <Truck className="h-3.5 w-3.5 text-crimson" />
              {t.reserve.windowLabel}
            </label>
            <select
              value={inspectionWindow}
              onChange={(e) => setInspectionWindow(e.target.value as InspectionWindow)}
              className="h-10 w-full rounded-xl border border-border-strong bg-surface px-3 text-sm text-ink focus:border-crimson focus:outline-none"
            >
              <option value="asap">{t.reserve.winAsap}</option>
              <option value="evening">{t.reserve.winEvening}</option>
              <option value="tomorrow">{t.reserve.winTomorrow}</option>
            </select>
          </div>

          {/* Detailed Address */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-ink">{t.reserve.addressLabel}</label>
            <textarea
              required
              rows={2}
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder={t.reserve.addressPlaceholder}
              className="w-full rounded-xl border border-border-strong bg-surface p-3 text-sm text-ink focus:border-crimson focus:outline-none resize-none"
            />
          </div>

          {formError && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400">
              {formError}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              disabled={mutation.isPending}
            >
              {t.common.cancel}
            </Button>
            <Button type="submit" variant="primary" disabled={mutation.isPending}>
              {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              {t.reserve.submitBtn}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
