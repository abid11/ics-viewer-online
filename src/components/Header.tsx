import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  currentPath: string;
  hasEvents: boolean;
  onNavigate: (path: string) => void;
  onLoadSample: () => void;
  onExportCsv: () => void;
}

const NAV_LINKS = [
  { href: '/', label: 'Viewer' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header({
  currentPath,
  hasEvents,
  onNavigate,
  onLoadSample,
  onExportCsv,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = currentPath === '/' || currentPath === '/index.html';

  const isActive = (href: string) => {
    if (href === '/') return isHome;
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  const handlePrimaryClick = () => {
    if (isHome) {
      if (hasEvents) onExportCsv();
      else onLoadSample();
    } else {
      onNavigate('/');
    }
  };

  const primaryLabel = isHome ? (hasEvents ? 'Export CSV' : 'Try sample') : 'Open viewer';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-900/[0.06] bg-[#FBFBFD]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#0A0C10] whitespace-nowrap shrink-0"
        >
          ICS Viewer Online
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.href);
              }}
              className={`transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline hover:underline-offset-[6px] hover:decoration-slate-300 ${
                isActive(link.href)
                  ? 'text-[#0A0C10]'
                  : 'text-[#525866] hover:text-[#0A0C10]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryClick}
            className="hidden sm:inline-flex h-9 items-center justify-center rounded-full bg-[#0A0C10] px-4 text-[13px] font-medium text-white transition-all duration-150 hover:bg-[#1F242E] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {primaryLabel}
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
            {[...NAV_LINKS, { href: '/privacy', label: 'Privacy Policy' }].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate(link.href);
                }}
                className={`flex min-h-[46px] items-center border-b border-slate-100 text-[15px] font-medium last:border-b-0 ${
                  isActive(link.href) ? 'text-[#0055FF]' : 'text-[#0A0C10]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                handlePrimaryClick();
              }}
              className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#0A0C10] px-5 text-sm font-medium text-white active:scale-[0.98] cursor-pointer"
            >
              {primaryLabel}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
