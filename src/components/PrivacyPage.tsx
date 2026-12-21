import { useDocumentMeta } from '../lib/useDocumentMeta';

interface PrivacyPageProps {
  onOpenCookiePreferences: () => void;
  onNavigate: (path: string) => void;
}

export function PrivacyPage({ onOpenCookiePreferences, onNavigate }: PrivacyPageProps) {
  useDocumentMeta({
    title: 'Privacy Policy — ICS Viewer Online',
    description:
      'Privacy Policy for ICS Viewer Online. Learn how local-only .ics parsing works, how cookies and preferences are stored, and our policy on Google AdSense third-party cookies and opt-out options.',
    path: '/privacy',
  });

  return (
    <main className="mx-auto max-w-3xl px-5 pt-16 pb-24 sm:px-8 sm:pt-24 sm:pb-32">
      <header className="animate-fade-rise">
        <p className="text-xs font-medium text-[#525866]">Legal · Effective December 21, 2026</p>
        <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[#0A0C10]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-[17px] leading-[1.6] text-[#525866]">
          ICS Viewer Online is built to protect your calendar data. This policy explains what stays
          on your device, how cookies may be used, and how you can manage your choices.
        </p>
      </header>

      <div className="mt-12 space-y-10 border-t border-slate-900/[0.08] pt-10 text-[15.5px] leading-[1.78] text-[#3E4452] animate-fade-rise-delay-1">
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A0C10]">
            1. Local-only processing of .ics files
          </h2>
          <p>
            When you drag and drop an <code className="font-mono text-[13px] text-[#0A0C10]">.ics</code>{' '}
            file or paste raw calendar text into ICS Viewer Online, all parsing, validation, search,
            and CSV export happen strictly inside your web browser using client-side JavaScript.
            Your calendar files, event titles, attendee addresses, locations, and descriptions are{' '}
            <strong className="font-semibold text-[#0A0C10]">
              never uploaded, transmitted, logged, or stored on any server
            </strong>
            . When you close or refresh the tab, parsed file contents are discarded from memory.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A0C10]">
            2. Information we receive directly
          </h2>
          <p>
            We do not require account registration and do not collect names, passwords, or payment
            details on this website. If you choose to contact us via email at{' '}
            <a
              href="mailto:m.huzaifa1abid@gmail.com"
              className="font-medium text-[#0055FF] underline underline-offset-4 break-all"
            >
              m.huzaifa1abid@gmail.com
            </a>
            , we will receive your email address and message strictly to respond to your inquiry.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A0C10]">
            3. Cookies and browser storage
          </h2>
          <p>
            Cookies are small text files stored in your browser by websites you visit. We use local
            browser storage (<code className="font-mono text-[13px] text-[#0A0C10]">localStorage</code>)
            to remember your cookie consent choice (Accept or Decline) so the consent notice does not
            appear repeatedly on every visit. You can change or reset your preference at any time
            using the button below or through your browser settings.
          </p>
          <button
            type="button"
            onClick={onOpenCookiePreferences}
            className="mt-1 inline-flex h-10 items-center rounded-full border border-slate-900/12 bg-white px-5 text-xs font-medium text-[#0A0C10] transition-colors hover:bg-slate-50 cursor-pointer"
          >
            Update cookie preferences
          </button>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A0C10]">
            4. Google AdSense and third-party advertising cookies
          </h2>
          <p>
            To keep ICS Viewer Online free to use, we may display advertisements provided by{' '}
            <strong className="font-semibold text-[#0A0C10]">Google AdSense</strong> and other
            third-party advertising partners in the future. Where advertising is enabled:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Third-party vendors, including Google, use cookies to serve ads based on a user’s
              prior visits to this website or other websites on the internet.
            </li>
            <li>
              Google’s use of advertising cookies (such as the DoubleClick cookie) enables Google
              and its partners to serve ads to you based on your visit to this site and/or other
              sites on the internet.
            </li>
            <li>
              These third-party cookies do <strong>not</strong> receive the contents of any{' '}
              <code className="font-mono text-[13px] text-[#0A0C10]">.ics</code> file you open on
              this page.
            </li>
            <li>
              We respect your browser cookie consent selection and provide clear opt-out controls
              for personalized advertising.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A0C10]">
            5. How to opt out of personalized ads
          </h2>
          <p>
            You may opt out of personalized advertising by visiting{' '}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0055FF] underline underline-offset-4"
            >
              Google Ads Settings
            </a>
            . Alternatively, you can opt out of a third-party vendor’s use of cookies for
            personalized advertising by visiting{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0055FF] underline underline-offset-4"
            >
              www.aboutads.info/choices
            </a>
            . You can also configure your browser to block or delete cookies entirely, though some
            sites may remember fewer preferences.
          </p>
          <p>
            For more details on how Google manages data in its advertising products, visit{' '}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0055FF] underline underline-offset-4"
            >
              Google’s Advertising Privacy Policy
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A0C10]">
            6. Hosting logs and external links
          </h2>
          <p>
            Our static web host (such as Vercel) may record standard server access metadata (for
            example, IP address, browser type, requested URL path, and timestamp) strictly to
            deliver pages reliably and prevent abuse. Articles on this site may link to external
            websites whose privacy practices we do not control; please review their respective
            policies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A0C10]">
            7. Your privacy rights (GDPR &amp; CCPA)
          </h2>
          <p>
            Depending on your jurisdiction (including the European Economic Area, United Kingdom,
            and California), you may have the right to request access to, correction of, or deletion
            of personal information we hold about you, and to withdraw consent for non-essential
            cookies. Because we do not operate user accounts or upload calendar files, you can
            withdraw browser storage consent immediately at any time or email us for any correspondence
            you have sent directly.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A0C10]">
            8. Children’s privacy and policy updates
          </h2>
          <p>
            ICS Viewer Online is not directed to children under 13, and we do not knowingly collect
            personal information from children. We may update this Privacy Policy as features or
            regulatory requirements evolve; the effective date at the top of this page reflects the
            latest revision.
          </p>
        </section>

        <section className="space-y-3 border-t border-slate-900/[0.08] pt-8">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0A0C10]">
            9. Contact us
          </h2>
          <p>
            If you have questions about this Privacy Policy or how cookies are handled, please email{' '}
            <a
              href="mailto:m.huzaifa1abid@gmail.com"
              className="font-medium text-[#0055FF] underline underline-offset-4 break-all"
            >
              m.huzaifa1abid@gmail.com
            </a>{' '}
            or use the{' '}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="font-medium text-[#0055FF] underline underline-offset-4"
            >
              Contact page
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
