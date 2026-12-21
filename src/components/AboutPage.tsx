import { useDocumentMeta } from '../lib/useDocumentMeta';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  useDocumentMeta({
    title: 'About Us — ICS Viewer Online',
    description:
      'Learn why ICS Viewer Online was built as a free, private, browser-based utility for viewing, validating, and converting .ics calendar files with zero uploads.',
    path: '/about',
  });

  return (
    <main className="mx-auto max-w-4xl px-5 pt-16 pb-24 sm:px-8 sm:pt-24 sm:pb-32">
      <header className="max-w-2xl animate-fade-rise">
        <p className="text-xs font-medium text-[#525866]">About Us</p>
        <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0C10] text-balance">
          Calendar inspection should stay private and effortless.
        </h1>
        <p className="mt-5 text-[18px] leading-[1.6] text-[#525866]">
          ICS Viewer Online is a free, independent web utility created to help anyone open,
          troubleshoot, and convert <code className="font-mono text-[15px] text-[#0A0C10]">.ics</code>{' '}
          calendar files directly inside their browser—without creating an account or handing
          personal schedules to a third-party server.
        </p>
      </header>

      <div className="mt-16 grid gap-6 sm:grid-cols-3 animate-fade-rise-delay-1">
        <div className="surface-card rounded-[24px] p-7">
          <h2 className="font-display text-lg font-semibold text-[#0A0C10]">Local by design</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
            Every file you drop or paste is read with standard browser APIs. Your meeting titles,
            attendees, and locations never leave your device.
          </p>
        </div>
        <div className="surface-card rounded-[24px] p-7">
          <h2 className="font-display text-lg font-semibold text-[#0A0C10]">Built for clarity</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
            Instead of squinting at raw RFC 5545 text, you get clean dates, searchable tables, line
            numbers for every error, and Excel-ready CSV exports.
          </p>
        </div>
        <div className="surface-card rounded-[24px] p-7">
          <h2 className="font-display text-lg font-semibold text-[#0A0C10]">Always free</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
            No sign-ups, no paywalled row limits, and no forced calendar imports. Drop a file, get
            your answer, and move on.
          </p>
        </div>
      </div>

      <section className="mt-16 space-y-5 border-t border-slate-900/[0.08] pt-12">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0A0C10]">
          How our parser and editorial guides work
        </h2>
        <p className="text-[16px] leading-[1.75] text-[#434956]">
          Many online file converters require uploading private calendar exports to a remote server
          just to preview a few rows. We built ICS Viewer Online using pure client-side TypeScript
          to unfold RFC 5545 continuation lines, decode escaped punctuation, evaluate UTC and
          regional <code className="font-mono text-[13px] text-[#0A0C10]">TZID</code> timestamps,
          and calculate a transparent validation score entirely in memory.
        </p>
        <p className="text-[16px] leading-[1.75] text-[#434956]">
          Alongside the tool, we publish straightforward troubleshooting guides on our{' '}
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="font-medium text-[#0055FF] underline underline-offset-4 hover:text-[#0044CC]"
          >
            blog
          </a>{' '}
          covering common import failures, Daylight Saving timezone rules, spreadsheet conversions,
          and calendar phishing safety.
        </p>
      </section>

      <section className="mt-12 space-y-4 border-t border-slate-900/[0.08] pt-12">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0A0C10]">
          Who maintains this site
        </h2>
        <p className="text-[16px] leading-[1.75] text-[#434956]">
          ICS Viewer Online is maintained independently by Huzaifa Abid. If you spot a parsing edge
          case, want to suggest a guide, or have a privacy question, reach out anytime at{' '}
          <a
            href="mailto:m.huzaifa1abid@gmail.com"
            className="font-medium text-[#0055FF] underline underline-offset-4 hover:text-[#0044CC] break-all"
          >
            m.huzaifa1abid@gmail.com
          </a>{' '}
          or visit the{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="font-medium text-[#0055FF] underline underline-offset-4 hover:text-[#0044CC]"
          >
            Contact page
          </a>
          .
        </p>
      </section>
    </main>
  );
}
