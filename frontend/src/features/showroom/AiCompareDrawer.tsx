import { useEffect, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Bot, Loader2, Send, ShoppingBag, Sparkles, Trash2 } from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { apiFetch, ApiError } from '@/lib/api';
import type { Item } from '@/lib/types';
import { FALLBACK_SVG_URI, formatEGP, resolveItemImages } from '@/lib/utils';
import { GradeBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Sheet, SheetContent } from '@/components/ui/Sheet';

export interface AiCompareDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeItem?: Item | null;
  onReserveItem: (item: Item) => void;
}

type RawCompareItem = Item & {
  expected_resale_price?: number;
  condition_grade?: string;
};

interface CompareResponse {
  type?: string;
  items?: RawCompareItem[];
  verdict_ar?: string;
  verdict_en?: string;
}

function normalizeComparedItem(raw: RawCompareItem): Item {
  return {
    ...raw,
    resale_price: raw.resale_price ?? raw.expected_resale_price ?? 0,
    grade: raw.grade ?? raw.condition_grade ?? 'B',
  };
}

export function AiCompareDrawer({
  open,
  onOpenChange,
  activeItem,
  onReserveItem,
}: AiCompareDrawerProps) {
  const { t, lang, showToast } = useApp();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<CompareResponse | null>(null);

  useEffect(() => {
    if (open && activeItem) {
      const prefill =
        lang === 'en'
          ? `Compare ${activeItem.title} with similar items`
          : `قارن ${activeItem.title} مع سلع مشابهة`;
      setQuery(prefill);
    }
  }, [open, activeItem?.item_id, lang]);

  const mutation = useMutation({
    mutationFn: async (searchText: string) => {
      return apiFetch<CompareResponse>('/api/chatbot/compare', {
        method: 'POST',
        body: JSON.stringify({
          query: searchText,
          message: searchText,
          item_id: activeItem?.item_id,
          item_id_1: activeItem?.item_id,
        }),
      });
    },
    onSuccess: (data) => {
      setResult(data);
    },
    onError: (err) => {
      const msg =
        err instanceof ApiError
          ? err.detail
          : lang === 'en'
          ? 'Could not reach AI assistant.'
          : 'تعذر الاتصال بالمساعد الذكي.';
      showToast(msg, 'error');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    mutation.mutate(trimmed);
  };

  const handleClear = () => {
    setQuery('');
    setResult(null);
  };

  const verdictText = result
    ? lang === 'en'
      ? result.verdict_en || result.verdict_ar
      : result.verdict_ar || result.verdict_en
    : '';

  const matchedItems = (result?.items || []).map(normalizeComparedItem);

  const quickPrompts =
    lang === 'en'
      ? ['Compare LG and Zanussi washing machines', 'TVs under 15000', 'Grade A appliances']
      : ['قارن بين غسالة ال جي وزانوسي', 'شاشات أقل من 15000', 'أجهزة Grade A'];

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-20 md:bottom-6 end-5 z-40">
        <Button
          variant="primary"
          size="lg"
          onClick={() => onOpenChange(true)}
          aria-label={t.botBtnAria}
          className="rounded-full shadow-lg px-4 gap-2"
        >
          <Bot className="h-5 w-5" />
          <span className="hidden sm:inline text-sm font-bold">{t.askBotBtn}</span>
        </Button>
      </div>

      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="end" className="flex flex-col p-0">
          {/* Header */}
          <div className="border-b border-border-subtle p-4 pe-12">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-crimson/10 text-crimson">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-ink">{t.botTitle}</h2>
                <p className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  {t.botOnline}
                </p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Welcome Bubble */}
            <div className="rounded-2xl border border-border-subtle bg-subtle/70 p-3.5 text-xs leading-relaxed text-ink">
              {t.botWelcome}
            </div>

            {activeItem && (
              <div className="flex items-center justify-between gap-2 rounded-xl border border-crimson/25 bg-crimson/5 px-3 py-2 text-xs">
                <span className="font-semibold text-ink truncate">{activeItem.title}</span>
                <GradeBadge grade={activeItem.grade} />
              </div>
            )}

            {/* Quick Prompts */}
            <div className="flex flex-wrap gap-1.5">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => {
                    setQuery(prompt);
                    mutation.mutate(prompt);
                  }}
                  className="rounded-full border border-border-strong bg-surface px-2.5 py-1 text-[11px] font-medium text-muted hover:border-crimson hover:text-crimson transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Loading */}
            {mutation.isPending && (
              <div className="flex items-center gap-2 rounded-xl border border-border-subtle bg-subtle/50 p-3 text-xs text-muted">
                <Loader2 className="h-4 w-4 animate-spin text-crimson" />
                <span>{lang === 'en' ? 'Analyzing Alexandria inventory...' : 'جاري تحليل معروضات الإسكندرية...'}</span>
              </div>
            )}

            {/* Verdict & Matched Items */}
            {result && !mutation.isPending && (
              <div className="space-y-3">
                {verdictText && (
                  <div className="whitespace-pre-line rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs leading-relaxed text-ink font-medium">
                    {verdictText}
                  </div>
                )}

                {matchedItems.length > 0 && (
                  <div className="space-y-2.5">
                    {matchedItems.map((m) => {
                      const img = resolveItemImages(m)[0];
                      return (
                        <div
                          key={m.item_id}
                          className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface p-2.5 shadow-xs"
                        >
                          <img
                            src={img}
                            alt={m.title}
                            onError={(e) => {
                              const el = e.currentTarget;
                              if (el.src !== FALLBACK_SVG_URI) el.src = FALLBACK_SVG_URI;
                            }}
                            className="h-14 w-14 shrink-0 rounded-lg object-cover bg-subtle"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <GradeBadge grade={m.grade} className="px-1.5 py-0 text-[10px]" />
                              <span className="text-[11px] text-muted truncate">
                                {t.districts[m.district] || m.district}
                              </span>
                            </div>
                            <div className="mt-0.5 truncate text-xs font-bold text-ink">
                              {m.title}
                            </div>
                            <div className="text-xs font-extrabold text-crimson">
                              {formatEGP(m.resale_price, lang)}
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => {
                              onOpenChange(false);
                              onReserveItem(m);
                            }}
                            className="shrink-0"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-border-subtle bg-surface p-3 flex items-center gap-2"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleClear}
              aria-label={t.botClearAria}
              title={t.botClearAria}
            >
              <Trash2 className="h-4 w-4 text-muted" />
            </Button>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.botPlaceholder}
              aria-label={t.botInputLabel}
              className="h-10 flex-1 rounded-xl border border-border-strong bg-subtle/50 px-3 text-xs text-ink focus:border-crimson focus:bg-surface focus:outline-none"
            />
            <Button type="submit" variant="primary" size="icon" disabled={mutation.isPending}>
              {mutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}
