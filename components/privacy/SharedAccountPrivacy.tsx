import IntentLink from '@/components/IntentLink';
import { CONTACT_EMAIL } from '@/lib/site-meta';
import { NOTICE_VERSION, SHARED_ACCOUNT_SITES } from '@/lib/identity/config';

const OPERATOR_NAME = 'Bcode8 AI Labs';
const LINK = 'text-forest-700 hover:text-forest-800 underline';

/**
 * The shared sign-in notice, rendered on /privacy only while
 * NEXT_PUBLIC_SHARED_IDENTITY=true. Adapted from bharatboard's version for
 * GlobalStudyBoard: no phone or WhatsApp numbers, no postal address, no
 * personal name, and no inactivity deletion (owner decisions, December 2026).
 */
export default function SharedAccountPrivacy() {
  const sites = SHARED_ACCOUNT_SITES.join(', ');
  return (
    <section id="shared-account" className="space-y-3">
      <h2 className="font-display text-2xl font-bold tracking-editorial text-ink">Your sign-in account</h2>
      <p className="text-sm text-stone-600">Shared account notice, version {NOTICE_VERSION}</p>
      <p>
        {OPERATOR_NAME}, India, runs GlobalStudyBoard and the sign-in system it uses. That one system also signs people
        in to {sites}. Signing in here does not give any other site your details: a site sees your account only if you
        join that site yourself and accept its notice. We record which sites you joined, when, and which notice version
        you accepted, and we never tell one site which other sites you use.
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>What the sign-in system collects</strong> — your e-mail address, to sign you in; your year of birth
          (required), to confirm you are 18 or older; your full date of birth only when the year alone cannot confirm
          that; and, if you use Google, the name and profile-picture link on your Google account. No phone number, no
          password and no postal address.
        </li>
        <li>
          <strong>Why</strong> — running your account and checking your age rest on contract (GDPR) and your consent
          (India&rsquo;s DPDP Act); security, abuse prevention and rate limits rest on legitimate interest.
        </li>
        <li>
          <strong>Security check</strong> — the sign-in form uses Cloudflare Turnstile, which reads browser and
          connection signals to tell people from automated sign-in attempts. Sign-in e-mails are delivered by Resend.
        </li>
        <li>
          <strong>How long we keep it</strong> — accounts are kept until you delete them. Leave GlobalStudyBoard and
          everything GlobalStudyBoard holds about you is erased at once; leave every site and the account itself is
          deleted after 30 days, during which you can rejoin. &ldquo;Delete my whole account&rdquo; erases it from every
          site at once. Deleted data drops out of daily backups within the backup window, about 7 days.
        </li>
        <li>
          <strong>Your rights</strong> — wherever you live, you can ask to see, export, correct or erase your data,
          leave a site, object, withdraw a consent, or name someone to act for you if you die or cannot act. Use{' '}
          <IntentLink href="/account" className={LINK}>
            Your account
          </IntentLink>{' '}
          or e-mail <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>{CONTACT_EMAIL}</a>; we answer within 30 days.
          You can also complain to the Data Protection Board of India, your EU supervisory authority, or the UK
          Information Commissioner&rsquo;s Office.
        </li>
        <li>
          <strong>Grievance Officer</strong> — write to the Grievance Officer at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>{CONTACT_EMAIL}</a>. We acknowledge every complaint
          within 48 hours and resolve it within one month.
        </li>
        <li>
          <strong>Changes</strong> — every version of this notice is dated. For an important change, such as a new
          purpose or a new kind of data, we ask you to accept the new version at your next sign-in. If GlobalStudyBoard
          is ever moved to a separate system or a different company, only its members&rsquo; data moves, limited to
          what it needs, and we tell you at least 30 days before.
        </li>
      </ul>
    </section>
  );
}
