import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, Search, TrendingDown } from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import { apiFetch } from '@/lib/api';
import type { PriceMatrixRow } from '@/lib/types';
import {
  CATEGORIES,
  GRADE_MULTIPLIERS,
  cn,
  formatEGP,
  formatNum,
} from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { GradeBadge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';

type RawPriceMatrixRow = PriceMatrixRow & {
  market_base_price_egp?: number;
  depreciation_rate_annual?: number;
  grade_a_price?: number;
  grade_b_price?: number;
  grade_c_price?: number;
  grade_d_price?: number;
};

interface NormalizedPriceRow {
  category: string;
  brand_model: string;
  basePrice: number;
  depPercent: number;
  gradeA: number;
  gradeB: number;
  gradeC: number;
  gradeD: number;
}

function normalizeRow(row: RawPriceMatrixRow): NormalizedPriceRow {
  const basePrice = Number(row.market_base_price_egp ?? row.base_price_egp ?? 0);
  const rawRate = Number(row.depreciation_rate_annual ?? row.annual_depreciation_rate ?? 0.08);
  const depPercent = rawRate <= 1 ? Math.round(rawRate * 100) : Math.round(rawRate);

  return {
    category: row.category,
    brand_model: row.brand_model,
    basePrice,
    depPercent,
    gradeA: row.grade_a_price ?? row.grade_a ?? Math.round(basePrice * GRADE_MULTIPLIERS.A),
    gradeB: row.grade_b_price ?? row.grade_b ?? Math.round(basePrice * GRADE_MULTIPLIERS.B),
    gradeC: row.grade_c_price ?? row.grade_c ?? Math.round(basePrice * GRADE_MULTIPLIERS.C),
    gradeD: row.grade_d_price ?? row.grade_d ?? Math.round(basePrice * GRADE_MULTIPLIERS.D),
  };
}

export function PriceIndexPage() {
  const { t, lang } = useApp();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const { data: rawRows, isLoading, isError } = useQuery({
    queryKey: ['price-matrix'],
    queryFn: () => apiFetch<RawPriceMatrixRow[]>('/api/price-matrix', { authScope: 'none' }),
  });

  const rows = useMemo(() => (rawRows ?? []).map(normalizeRow), [rawRows]);

  const categories = useMemo(() => {
    const set = new Set<string>(['All', ...CATEGORIES]);
    for (const r of rows) {
      if (r.category) set.add(r.category);
    }
    return Array.from(set);
  }, [rows]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((row) => {
      if (selectedCategory !== 'All' && row.category.toLowerCase() !== selectedCategory.toLowerCase()) {
        return false;
      }
      if (q && !row.brand_model.toLowerCase().includes(q) && !row.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [rows, selectedCategory, searchQuery]);

  const handleSellSimilar = (row: NormalizedPriceRow) => {
    const params = new URLSearchParams({
      category: row.category,
      title: row.brand_model,
    });
    navigate(`/sell?${params.toString()}`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      {/* Header */}
      <section className="rounded-3xl border border-border-subtle bg-surface p-6 md:p-8 shadow-sm space-y-5">
        <div className="space-y-2 max-w-3xl">
          <h1 className="text-2xl md:text-3xl font-extrabold text-ink">{t.priceIndex.pageTitle}</h1>
          <p className="text-sm md:text-base text-muted">{t.priceIndex.pageSubtitle}</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.priceIndex.catFilterLabel}>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer',
                    active
                      ? 'bg-crimson text-white shadow-sm'
                      : 'bg-subtle text-muted hover:bg-border-subtle hover:text-ink'
                  )}
                >
                  {cat === 'All' ? (lang === 'en' ? 'All Categories' : 'كل الفئات') : cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <label htmlFor="price-index-search" className="sr-only">
              {t.priceIndex.searchLabel}
            </label>
            <Search className="pointer-events-none absolute top-1/2 start-3.5 -translate-y-1/2 h-4 w-4 text-muted" />
            <input
              id="price-index-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.priceIndex.searchPlaceholder}
              className="h-10 w-full rounded-xl border border-border-strong bg-canvas ps-10 pe-4 text-sm text-ink placeholder:text-tertiary focus:border-crimson focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Loading */}
      {isLoading && (
        <div className="rounded-3xl border border-border-subtle bg-surface p-6 space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-center text-sm font-semibold text-red-600 dark:text-red-400">
          {lang === 'en' ? 'Unable to load the price matrix right now.' : 'تعذر تحميل مؤشر الأسعار حالياً.'}
        </div>
      )}

      {/* Data Table */}
      {!isLoading && !isError && (
        <section className="rounded-3xl border border-border-subtle bg-surface shadow-sm overflow-hidden">
          {filteredRows.length === 0 ? (
            <div className="p-10 text-center text-sm text-muted">
              {lang === 'en' ? 'No matching models found.' : 'لا توجد موديلات مطابقة للبحث.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse min-w-[820px]">
                <thead>
                  <tr className="border-b border-border-subtle bg-subtle/60 text-xs font-bold text-muted">
                    <th className="px-4 py-3.5 text-start">{t.priceIndex.thCategory}</th>
                    <th className="px-4 py-3.5 text-start">{t.priceIndex.thModel}</th>
                    <th className="px-4 py-3.5 text-start">{t.priceIndex.thBase}</th>
                    <th className="px-4 py-3.5 text-start">{t.priceIndex.thDep}</th>
                    <th className="px-3 py-3.5 text-start">
                      <GradeBadge grade="A" />
                    </th>
                    <th className="px-3 py-3.5 text-start">
                      <GradeBadge grade="B" />
                    </th>
                    <th className="px-3 py-3.5 text-start">
                      <GradeBadge grade="C" />
                    </th>
                    <th className="px-3 py-3.5 text-start">
                      <GradeBadge grade="D" />
                    </th>
                    <th className="px-4 py-3.5 text-end">{t.priceIndex.thAction}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle text-sm">
                  {filteredRows.map((row) => (
                    <tr
                      key={`${row.category}-${row.brand_model}`}
                      className="hover:bg-subtle/40 transition-colors"
                    >
                      <td className="px-4 py-3.5">
                        <span className="rounded-full bg-subtle px-2.5 py-1 text-xs font-semibold text-muted">
                          {row.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-bold text-ink">{row.brand_model}</td>
                      <td className="px-4 py-3.5 font-semibold text-ink">
                        {formatEGP(row.basePrice, lang)}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                          <TrendingDown className="h-3.5 w-3.5" />
                          {formatNum(row.depPercent, lang)}%
                        </span>
                      </td>
                      <td className="px-3 py-3.5 font-bold text-emerald-600 dark:text-emerald-400">
                        {formatEGP(row.gradeA, lang)}
                      </td>
                      <td className="px-3 py-3.5 font-semibold text-blue-600 dark:text-blue-400">
                        {formatEGP(row.gradeB, lang)}
                      </td>
                      <td className="px-3 py-3.5 font-semibold text-amber-600 dark:text-amber-400">
                        {formatEGP(row.gradeC, lang)}
                      </td>
                      <td className="px-3 py-3.5 font-semibold text-crimson">
                        {formatEGP(row.gradeD, lang)}
                      </td>
                      <td className="px-4 py-3.5 text-end">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleSellSimilar(row)}
                        >
                          <span>{t.priceIndex.sellSimilar}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
