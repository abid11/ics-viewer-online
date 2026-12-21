interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenCookiePreferences: () => void;
}

export function Footer({ onNavigate, onOpenCookiePreferences }: FooterProps) {
  const linkClass =
    'text-sm text-[#525866] transition-colors hover:text-[#0A0C10] whitespace-nowrap';

  return (
    <footer className="border-t border-slate-900/[0.06] bg-[#FBFBFD]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-display text-lg font-bold tracking-[-0.02em] text-[#0A0C10]"
            >
              ICS Viewer Online
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#525866]">
              Free browser-based tool to open, validate, search, and convert .ics calendar files to
              CSV with zero server uploads.
            </p>
            <p className="mt-4 text-sm text-[#525866]">
              <a
                href="mailto:m.huzaifa1abid@gmail.com"
                className="font-medium text-[#0A0C10] underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#0055FF] hover:decoration-[#0055FF] break-all"
              >
                m.huzaifa1abid@gmail.com
              </a>
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold text-[#868C98]">Product</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className={linkClass}
                >
                  ICS Viewer
                </a>
              </li>
              <li>
                <a
                  href="/#how-to-open"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'how-to-open');
                  }}
                  className={linkClass}
                >
                  How to Open
                </a>
              </li>
              <li>
                <a
                  href="/#ics-vs-csv"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'ics-vs-csv');
                  }}
                  className={linkClass}
                >
                  ICS vs CSV
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'faq');
                  }}
                  className={linkClass}
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold text-[#868C98]">Resources</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/blog');
                  }}
                  className={linkClass}
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/blog/why-ics-file-wont-import"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/blog/why-ics-file-wont-import');
                  }}
                  className={linkClass}
                >
                  Fix ICS Errors
                </a>
              </li>
              <li>
                <a
                  href="/blog/how-to-convert-ics-to-csv-excel"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/blog/how-to-convert-ics-to-csv-excel');
                  }}
                  className={linkClass}
                >
                  ICS to CSV Guide
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold text-[#868C98]">Company &amp; Legal</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className={linkClass}
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy');
                  }}
                  className={linkClass}
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className={linkClass}
                >
                  Contact Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookiePreferences}
                  className="text-sm text-[#525866] transition-colors hover:text-[#0A0C10] cursor-pointer"
                >
                  Cookie preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-slate-900/[0.06] pt-8 text-xs text-[#868C98] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ICS Viewer Online. All rights reserved.</p>
          <p>Client-side only · Nothing uploaded · No sign-up required</p>
        </div>
      </div>
    </footer>
  );
}
