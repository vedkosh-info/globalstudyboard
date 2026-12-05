import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import AskSearchForm from '@/components/AskSearchForm';
import IntentLink from '@/components/IntentLink';
import LastUpdated from '@/components/LastUpdated';
import { pageMetadata } from '@/lib/seo';
import { SITE_REVIEWED } from '@/lib/site-meta';

export const metadata: Metadata = pageMetadata({
  title: 'Ask GSB — Find Admissions Guides and Resources',
  description: 'Search published guides to university admissions, entrance exams, scholarships and studying abroad.',
  path: '/ask',
});

const DIRECTORIES = [
  { href: '/colleges', label: 'Universities' },
  { href: '/fields', label: 'Fields of study' },
  { href: '/exams', label: 'Entrance exams' },
  { href: '/calendar', label: 'Admissions calendars' },
  { href: '/scholarships', label: 'Scholarships' },
  { href: '/regions', label: 'Study destinations' },
];

export default function AskPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="mb-3 font-display text-4xl font-bold tracking-editorial text-ink md:text-5xl">Ask GSB</h1>
        <p className="editorial-lede text-lg leading-relaxed text-stone-700">
          Find published guides to admissions, exams and funding for your study destination.
        </p>
      </header>

      <AskSearchForm />

      <nav aria-labelledby="ask-browse">
        <h2 id="ask-browse" className="mb-3 font-display text-xl font-semibold text-ink">Browse by topic</h2>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {DIRECTORIES.map(({ href, label }) => (
            <li key={href}>
              <IntentLink href={href} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 font-semibold text-forest-800 no-underline hover:border-forest-400">
                {label}<ArrowRight className="h-4 w-4" aria-hidden="true" />
              </IntentLink>
            </li>
          ))}
        </ul>
      </nav>

      <LastUpdated date={SITE_REVIEWED} />
    </div>
  );
}
