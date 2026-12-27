import { Accordion } from '@animate-ui/react/primitives/radix-ui';
import {
  Banknote,
  ChevronDown,
  Eye,
  ScanSearch,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { useApp } from '@/providers/AppProviders';

export function AboutPage() {
  const { t } = useApp();

  const guarantees = [
    {
      id: 'g1',
      title: t.about.g1Title,
      desc: t.about.g1Desc,
      icon: ShieldCheck,
      accent: 'bg-crimson-light text-crimson',
    },
    {
      id: 'g2',
      title: t.about.g2Title,
      desc: t.about.g2Desc,
      icon: ScanSearch,
      accent: 'bg-blue-500/15 text-blue-600 dark:text-blue-400',
    },
    {
      id: 'g3',
      title: t.about.g3Title,
      desc: t.about.g3Desc,
      icon: Eye,
      accent: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    },
    {
      id: 'g4',
      title: t.about.g4Title,
      desc: t.about.g4Desc,
      icon: Banknote,
      accent: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    },
    {
      id: 'g5',
      title: t.about.g5Title,
      desc: t.about.g5Desc,
      icon: Store,
      accent: 'bg-purple-500/15 text-purple-600 dark:text-purple-400',
    },
  ];

  const faqs = [
    { id: 'faq1', q: t.about.faq1Q, a: t.about.faq1A },
    { id: 'faq2', q: t.about.faq2Q, a: t.about.faq2A },
    { id: 'faq3', q: t.about.faq3Q, a: t.about.faq3A },
    { id: 'faq4', q: t.about.faq4Q, a: t.about.faq4A },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-10">
      {/* Trust Charter Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border-subtle bg-surface p-7 md:p-10 shadow-sm">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-crimson-light px-3.5 py-1.5 text-xs font-bold text-crimson">
            <ShieldCheck className="h-4 w-4" />
            {t.about.trustPill}
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold text-ink leading-tight">
            {t.about.heroTitle}
          </h1>
          <p className="text-sm md:text-base text-muted leading-relaxed">{t.about.heroDesc}</p>
        </div>
      </section>

      {/* 5 Anti-Fesal Guarantees */}
      <section className="space-y-5">
        <h2 className="text-xl md:text-2xl font-extrabold text-ink">{t.about.guaranteesTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {guarantees.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-sm space-y-3 hover:border-border-strong transition-colors"
              >
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${item.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-ink">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="rounded-3xl border border-border-subtle bg-surface p-6 md:p-8 shadow-sm space-y-5">
        <h2 className="text-xl md:text-2xl font-extrabold text-ink">{t.about.faqTitle}</h2>

        <Accordion.Root type="single" collapsible defaultValue="faq1" className="space-y-3">
          {faqs.map((faq) => (
            <Accordion.Item
              key={faq.id}
              value={faq.id}
              className="rounded-2xl border border-border-subtle bg-canvas/50 overflow-hidden"
            >
              <Accordion.Header className="flex">
                <Accordion.Trigger className="group flex flex-1 items-center justify-between gap-4 px-5 py-4 text-start text-sm md:text-base font-bold text-ink hover:bg-subtle/60 transition-colors cursor-pointer">
                  <span>{faq.q}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="px-5 pb-4 pt-1 text-sm text-muted leading-relaxed">
                {faq.a}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </section>
    </div>
  );
}
