import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  hasEvents: boolean;
  onLoadSample: () => void;
  onExportCsv: () => void;
}

const NAV_LINKS = [
  { href: '#workspace', label: 'Workspace' },
  { href: '#how-to-open', label: 'How to Open' },
  { href: '#ics-vs-csv', label: 'ICS vs CSV' },
  { href: '#faq', label: 'FAQ' },
];

export function Header({ hasEvents, onLoadSample, onExportCsv }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-900/[0.06] bg-[#FBFBFD]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#0A0C10] whitespace-nowrap shrink-0"
        >
          ICS Viewer Online
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#525866]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors duration-150 hover:text-[#0A0C10] hover:underline hover:underline-offset-[6px] hover:decoration-slate-300 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={hasEvents ? onExportCsv : onLoadSample}
            className="hidden sm:inline-flex h-9 items-center justify-center rounded-full bg-[#0A0C10] px-4 text-[13px] font-medium text-white transition-all duration-150 hover:bg-[#1F242E] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {hasEvents ? 'Export CSV' : 'Try sample'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-slate-900/10 bg-white text-[#0A0C10] transition-colors hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-900/[0.06] bg-white/95 backdrop-blur-xl md:hidden animate-panel-in">
          <nav aria-label="Mobile" className="flex flex-col px-5 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center border-b border-slate-100 text-[15px] font-medium text-[#0A0C10] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (hasEvents) onExportCsv();
                else onLoadSample();
              }}
              className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#0A0C10] px-5 text-sm font-medium text-white active:scale-[0.98] cursor-pointer"
            >
              {hasEvents ? 'Export CSV' : 'Try sample'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
