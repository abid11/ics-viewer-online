import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, ICS_VS_CSV_ROWS, PLATFORM_GUIDES, type PlatformGuide } from '../data/seoContent';

export function SeoSections() {
  const [activePlatform, setActivePlatform] = useState<PlatformGuide['id']>('windows');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentGuide =
    PLATFORM_GUIDES.find((g) => g.id === activePlatform) ?? PLATFORM_GUIDES[0];

  return (
    <div className="mt-24 sm:mt-32">
      {/* Band 1: What is an ICS file? (Porcelain canvas, 2-col editorial + decoded snippet card) */}
      <section
        aria-labelledby="what-is-ics-heading"
        className="border-t border-slate-900/[0.06] bg-white py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold text-[#0055FF]">Format guide</p>
            <h2
              id="what-is-ics-heading"
              className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0C10] sm:text-4xl text-balance"
            >
              What is an ICS file?
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#525866]">
              An <strong className="font-semibold text-[#0A0C10]">.ics file</strong> (also called an
              iCalendar file) is the universal plain-text format defined by RFC 5545 for storing and
              sharing calendar events. Almost every scheduling platform — Google Calendar, Apple
              Calendar, Microsoft Outlook, and Thunderbird — relies on .ics files for meeting
              invites, flight itineraries, and shared schedules.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#525866]">
              Inside, each <code className="font-mono text-[13px] text-[#0A0C10]">VEVENT</code>{' '}
              block stores structured fields like{' '}
              <code className="font-mono text-[13px] text-[#0A0C10]">SUMMARY</code> (title),{' '}
              <code className="font-mono text-[13px] text-[#0A0C10]">DTSTART</code> /{' '}
              <code className="font-mono text-[13px] text-[#0A0C10]">DTEND</code>,{' '}
              <code className="font-mono text-[13px] text-[#0A0C10]">UID</code>,{' '}
              <code className="font-mono text-[13px] text-[#0A0C10]">LOCATION</code>, and{' '}
              <code className="font-mono text-[13px] text-[#0A0C10]">DESCRIPTION</code>. Because it
              is readable text, you can safely inspect it here before importing it anywhere.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="surface-card rounded-[24px] overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-900/[0.06] bg-[#FAFAFC] px-6 py-3.5 text-xs text-[#868C98]">
                <span className="font-mono">invite.ics</span>
                <span>RFC 5545 structure</span>
              </div>
              <pre className="overflow-x-auto bg-[#0D1117] px-6 py-6 font-mono text-[12.5px] leading-7 text-slate-300">
                <span className="text-slate-500">BEGIN:</span>VCALENDAR{'\n'}
                <span className="text-slate-500">VERSION:</span>2.0{'\n'}
                <span className="text-slate-500">BEGIN:</span>VEVENT{'\n'}
                <span className="text-blue-300">UID:</span>design-review@example.com{'\n'}
                <span className="text-blue-300">DTSTART:</span>20270118T150000Z{'\n'}
                <span className="text-blue-300">DTEND:</span>20270118T160000Z{'\n'}
                <span className="text-emerald-300">SUMMARY:</span>Spring Launch Review{'\n'}
                <span className="text-slate-500">LOCATION:</span>Studio Room 4{'\n'}
                <span className="text-slate-500">END:</span>VEVENT{'\n'}
                <span className="text-slate-500">END:</span>VCALENDAR
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: How to open ICS on Windows / Mac / Android / iPhone */}
      <section
        id="how-to-open"
        aria-labelledby="how-to-open-heading"
        className="scroll-mt-20 border-t border-slate-900/[0.06] bg-[#F4F5F8] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="how-to-open-heading"
              className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0C10] sm:text-4xl text-balance"
            >
              How to open an ICS file on any device
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#525866]">
              Select your platform to import natively, or drop the file above to inspect every event
              without adding it to your calendar.
            </p>

            <div
              role="tablist"
              aria-label="Operating system guide"
              className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-white p-1.5 shadow-[0_1px_3px_rgba(10,12,16,0.06)] border border-slate-900/[0.06]"
            >
              {PLATFORM_GUIDES.map((guide) => (
                <button
                  key={guide.id}
                  type="button"
                  role="tab"
                  aria-selected={activePlatform === guide.id}
                  onClick={() => setActivePlatform(guide.id)}
                  className={`h-9 rounded-full px-5 text-sm font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    activePlatform === guide.id
                      ? 'bg-[#0A0C10] text-white'
                      : 'text-[#525866] hover:text-[#0A0C10]'
                  }`}
                >
                  {guide.label}
                </button>
              ))}
            </div>
          </div>

          <div
            key={currentGuide.id}
            role="tabpanel"
            aria-label={`${currentGuide.label} instructions`}
            className="animate-panel-in surface-card mx-auto mt-10 max-w-4xl rounded-[28px] p-7 sm:p-11"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-900/[0.06] pb-6">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#0A0C10]">
                Open .ics on {currentGuide.label}
              </h3>
              <p className="text-xs text-[#868C98]">Default app · {currentGuide.defaultApp}</p>
            </div>

            <ol className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {currentGuide.steps.map((step, i) => (
                <li key={step} className="flex gap-4 text-[15px] leading-relaxed text-[#434956]">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#0055FF] mt-1 shrink-0">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <p className="mt-8 border-t border-slate-900/[0.06] pt-6 text-sm leading-relaxed text-[#525866]">
              <strong className="font-semibold text-[#0A0C10]">Tip:</strong> {currentGuide.tip}
            </p>
          </div>
        </div>
      </section>

      {/* Band 3: ICS vs CSV */}
      <section
        id="ics-vs-csv"
        aria-labelledby="ics-vs-csv-heading"
        className="scroll-mt-20 border-t border-slate-900/[0.06] bg-[#FBFBFD] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="ics-vs-csv-heading"
              className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0C10] sm:text-4xl text-balance"
            >
              ICS vs CSV
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#525866]">
              Keep .ics for syncing events between calendar apps. Convert to .csv when you want to
              audit, sort, or share schedules in Excel and Google Sheets.
            </p>
          </div>

          <div className="surface-card mt-10 overflow-hidden rounded-[24px]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-900/[0.06] bg-[#FAFAFC] text-xs font-semibold text-[#868C98]">
                    <th className="px-7 py-4 w-[24%]">Attribute</th>
                    <th className="px-7 py-4 w-[38%]">ICS (.ics / iCalendar)</th>
                    <th className="px-7 py-4 w-[38%]">CSV (.csv / Spreadsheet)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/[0.05] bg-white">
                  {ICS_VS_CSV_ROWS.map((row) => (
                    <tr key={row.feature} className="transition-colors hover:bg-[#FAFAFC]">
                      <td className="px-7 py-5 font-medium text-[#0A0C10] align-top">
                        {row.feature}
                      </td>
                      <td className="px-7 py-5 text-[#525866] align-top leading-relaxed">
                        {row.ics}
                      </td>
                      <td className="px-7 py-5 text-[#525866] align-top leading-relaxed">
                        {row.csv}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-20 border-t border-slate-900/[0.06] bg-white py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0C10] sm:text-4xl text-balance"
            >
              Questions, answered.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525866]">
              Quick answers about privacy, RFC 5545 validation, and converting .ics files in your
              browser.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-900/[0.08] border-t border-b border-slate-900/[0.08]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full min-h-[64px] items-center justify-between gap-6 py-5 text-left cursor-pointer group"
                  >
                    <span className="font-display text-[16px] font-semibold tracking-[-0.01em] text-[#0A0C10] transition-colors group-hover:text-[#0055FF]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#868C98] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0055FF]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="animate-panel-in pb-6 pr-10 text-[15px] leading-[1.7] text-[#525866]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-900/[0.06] bg-[#FBFBFD]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-xs text-[#868C98] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            <strong className="font-semibold text-[#0A0C10]">ICS Viewer Online</strong> · Free
            client-side tool · Zero uploads, no sign-up required.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#workspace" className="transition-colors hover:text-[#0A0C10]">
              Workspace
            </a>
            <a href="#how-to-open" className="transition-colors hover:text-[#0A0C10]">
              How to Open
            </a>
            <a href="#ics-vs-csv" className="transition-colors hover:text-[#0A0C10]">
              ICS vs CSV
            </a>
            <a href="#faq" className="transition-colors hover:text-[#0A0C10]">
              FAQ
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
