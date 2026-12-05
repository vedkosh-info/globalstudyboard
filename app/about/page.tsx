import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import IntentLink from '@/components/IntentLink';
import { ShieldCheck, BookOpenCheck, RefreshCw, Globe2, AlertTriangle } from 'lucide-react';
import { REGIONS } from '@/lib/regions';
import LastUpdated from '@/components/LastUpdated';
import SiteStats from '@/components/SiteStats';
import { SITE_REVIEWED, CONTACT_EMAIL } from '@/lib/site-meta';

export const metadata: Metadata = pageMetadata({
  title: 'About \u2014 How We Source & Verify Information',
  description:
    'GlobalStudyBoard is an independent study-abroad and entrance-exam guide. Learn who we are, where our information comes from, and how we verify every detail against official sources.',
  path: '/about',
  keywords: [
    'about GlobalStudyBoard',
    'how GlobalStudyBoard verifies information',
    'study abroad guide sources',
    'entrance exam information sources',
    'independent college admission guide',
  ],
});

const PRINCIPLES = [
  {
    icon: <BookOpenCheck className="w-5 h-5" />,
    title: 'Official sources only',
    body: 'Exam formats, fees, deadlines and eligibility come from the conducting body or university itself: College Board, ETS, UCAS, IIT/JEE authorities, and each university\u2019s admissions office. Every exam page links to its official website.',
  },
  {
    icon: <RefreshCw className="w-5 h-5" />,
    title: 'Reviewed and dated',
    body: 'Admission rules change every cycle. We review our content against official notifications and mark when information was last checked, rather than letting pages quietly go stale.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'No invented numbers',
    body: 'We never fabricate rankings, cut-offs, fees or acceptance statistics. If a figure cannot be tied to an official source, we leave it out instead of guessing.',
  },
  {
    icon: <Globe2 className="w-5 h-5" />,
    title: 'Independent and global',
    body: `We are not affiliated with any government, government agency, university, exam board or consultancy, and we don\u2019t sell admissions. Coverage spans ${REGIONS.length} regions so you can compare systems side by side.`,
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-12">
      <header>
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-stone-500 mb-3">
          Independent · Verified against official sources
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-editorial leading-[1.08] text-ink mb-5">
          About GlobalStudyBoard
        </h1>
        <p className="editorial-lede text-stone-800 text-lg leading-relaxed">
          GlobalStudyBoard is an independent guide to universities, entrance exams and scholarships
          worldwide.
        </p>
        <p className="editorial-lede text-stone-800 text-lg leading-relaxed mt-3">
          We pull the scattered, hard-to-compare facts of global admissions into one clear place,
          and make every claim checkable against its official source.
        </p>
        <LastUpdated date={SITE_REVIEWED} className="mt-5" />
      </header>

      {/* Live catalogue KPIs (driven by lib/site-stats.ts — never hard-coded) */}
      <SiteStats />

      {/* Who runs it, and how to check us */}
      <section className="bg-cream-50 border border-stone-200 rounded-2xl p-6">
        <h2 className="font-display text-xl font-bold tracking-editorial text-ink mb-2">
          Who runs GlobalStudyBoard — and how to check us
        </h2>
        <p className="text-stone-700 leading-relaxed m-0">
          GlobalStudyBoard is written and maintained by an independent editorial team. It is not
          affiliated with any government, university, examination board or admissions agent.
        </p>
        <p className="text-stone-700 leading-relaxed mt-3 mb-0">
          We build for verification first. Every page names the official source behind its facts,
          and every guide shows when it was last verified.
        </p>
        <p className="text-stone-700 leading-relaxed mt-3 mb-0">
          Our{' '}
          <IntentLink href="/editorial-policy" className="text-forest-700 underline underline-offset-2">
            editorial policy
          </IntentLink>{' '}
          sets out the research, separate verification pass and correction process each page goes
          through. The complete index of{' '}
          <IntentLink href="/sources" className="text-forest-700 underline underline-offset-2">
            official sources we cite
          </IntentLink>{' '}
          is public.
        </p>
        <p className="text-stone-700 leading-relaxed mt-3 mb-0">
          Use us to orient and compare, then confirm the final details on the official website
          before you act on them (see our{' '}
          <IntentLink href="/disclaimer" className="text-forest-700 underline underline-offset-2">
            disclaimer
          </IntentLink>
          ).
        </p>
      </section>

      {/* Where our information comes from */}
      <section>
        <h2 className="font-display text-2xl md:text-3xl font-bold tracking-editorial text-ink mb-6">
          How we source &amp; verify information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="bg-white border border-stone-200 rounded-2xl p-5">
              <div className="text-forest-700 mb-3">{p.icon}</div>
              <h3 className="font-semibold text-ink text-base mb-2">{p.title}</h3>
              <p className="text-stone-700 text-sm leading-relaxed m-0">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What we are not */}
      <section className="border border-amber-300/70 bg-amber-50 rounded-2xl p-6">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-display text-xl font-bold tracking-editorial text-ink mb-2">
              What we are not
            </h2>
            <p className="text-stone-700 leading-relaxed m-0">
              We are not an official examination body, a university, or a paid admissions agent.
              Nothing here is legal, financial or immigration advice.
            </p>
            <p className="text-stone-700 leading-relaxed mt-3 mb-0">
              Fees, deadlines, rankings and eligibility change every academic year. Always confirm
              the current details on the official university, the examination website, or the
              official representative of that country before applying.
            </p>
          </div>
        </div>
      </section>

      {/* Contact / next steps */}
      <section className="on-dark bg-forest-700 text-cream-50 rounded-3xl px-6 sm:px-10 py-8">
        <h2 className="font-display text-2xl font-bold tracking-editorial mb-2">
          Spotted something out of date?
        </h2>
        <p className="text-cream-50/85 mb-5">
          We&rsquo;d rather hear it from you than leave it wrong. Tell us and we&rsquo;ll check it
          against the official source.
        </p>
        <IntentLink
          href="/contact"
          className="inline-flex items-center justify-center bg-cream-50 hover:bg-cream-100 text-forest-900 font-semibold px-6 py-3 rounded-full no-underline transition-colors"
        >
          Contact us →
        </IntentLink>
        <p className="text-cream-50/85 text-sm mt-4 mb-0">
          Or email us directly at{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-cream-50 underline underline-offset-2 hover:text-cream-100 font-medium focus-visible:outline-cream-50"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
