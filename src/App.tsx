import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Code2,
  ShieldCheck,
  TableProperties,
  Upload,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { BlogPage } from './components/BlogPage';
import { ContactPage } from './components/ContactPage';
import { CONSENT_STORAGE_KEY, type ConsentChoice, CookieBanner } from './components/CookieBanner';
import { type EventFilter, EventsTable } from './components/EventsTable';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { type InputMode, InputWorkspace } from './components/InputWorkspace';
import { PrivacyPage } from './components/PrivacyPage';
import { RawIcsViewer } from './components/RawIcsViewer';
import { SeoSections } from './components/SeoSections';
import { ValidatorPanel } from './components/ValidatorPanel';
import { BLOG_POSTS } from './data/blogPosts';
import { CLEAN_SAMPLE_ICS, ISSUES_SAMPLE_ICS } from './data/sampleIcs';
import { eventsToCsv, formatBytes, parseIcs } from './lib/icsParser';
import { useRouter } from './lib/router';

type ResultTab = 'events' | 'validator' | 'raw';

const HOME_META = {
  title: 'ICS Viewer Online — Open & Convert ICS Files Free',
  description:
    'Free ICS viewer online to open .ics files, inspect calendar events, validate RFC 5545 errors with a quality score, and export to CSV privately in your browser.',
};

function readStoredConsent(): ConsentChoice {
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'declined') return val;
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const { pathname, route, navigate } = useRouter();

  const [inputMode, setInputMode] = useState<InputMode>('upload');
  const [rawText, setRawText] = useState('');
  const [sourceName, setSourceName] = useState('');
  const [byteSize, setByteSize] = useState(0);
  const [fileError, setFileError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<ResultTab>('events');
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<EventFilter>('all');
  const [highlightedLine, setHighlightedLine] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [cookieConsent, setCookieConsent] = useState<ConsentChoice>(() =>
    typeof window !== 'undefined' ? readStoredConsent() : null,
  );
  const [bannerForcedOpen, setBannerForcedOpen] = useState(false);

  const openPickerRef = useRef<(() => void) | null>(null);

  // Sync home / 404 meta tags (subpages manage their own via useDocumentMeta)
  useEffect(() => {
    if (route.name === 'home') {
      document.title = HOME_META.title;
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', HOME_META.description);
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', HOME_META.title);
      document
        .querySelector('meta[property="og:description"]')
        ?.setAttribute('content', HOME_META.description);
      document
        .querySelector('meta[name="twitter:title"]')
        ?.setAttribute('content', HOME_META.title);
      document
        .querySelector('meta[name="twitter:description"]')
        ?.setAttribute('content', HOME_META.description);
      const canonicalHref = `${window.location.origin}/`;
      let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalHref);
      document
        .querySelector('meta[property="og:url"]')
        ?.setAttribute('content', canonicalHref);
    } else if (route.name === 'not-found') {
      document.title = 'Page Not Found — ICS Viewer Online';
    }
  }, [route.name]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  const handleSaveConsent = useCallback(
    (choice: 'accepted' | 'declined') => {
      setCookieConsent(choice);
      setBannerForcedOpen(false);
      try {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
      } catch {
        // Ignore storage errors in strict privacy modes
      }
      showToast(choice === 'accepted' ? 'Cookie preferences saved.' : 'Non-essential cookies declined.');
    },
    [showToast],
  );

  const handleOpenCookiePreferences = useCallback(() => {
    setBannerForcedOpen(true);
  }, []);

  const handleNavigate = useCallback(
    (path: string, hash?: string) => {
      navigate(path, { hash });
    },
    [navigate],
  );

  const parsed = useMemo(() => {
    if (!rawText.trim()) return null;
    return parseIcs(rawText);
  }, [rawText]);

  const filteredEvents = useMemo(() => {
    if (!parsed) return [];
    const now = Date.now();
    const q = searchQuery.trim().toLowerCase();

    return parsed.events.filter((ev) => {
      if (filter === 'upcoming' && !(ev.start?.date && ev.start.date.getTime() >= now)) {
        return false;
      }
      if (filter === 'past' && !(ev.start?.date && ev.start.date.getTime() < now)) {
        return false;
      }
      if (filter === 'allday' && !ev.isAllDay) {
        return false;
      }
      if (filter === 'issues' && ev.errorCount === 0 && ev.warningCount === 0) {
        return false;
      }

      if (!q) return true;
      return (
        ev.summary.toLowerCase().includes(q) ||
        ev.location.toLowerCase().includes(q) ||
        ev.description.toLowerCase().includes(q) ||
        ev.uid.toLowerCase().includes(q) ||
        ev.categories.toLowerCase().includes(q)
      );
    });
  }, [parsed, searchQuery, filter]);

  const handleRawTextChange = (text: string, name?: string, size?: number) => {
    setRawText(text);
    if (name !== undefined) setSourceName(name);
    setByteSize(size ?? new Blob([text]).size);
    setHighlightedLine(null);
  };

  const loadCleanSample = () => {
    setFileError(null);
    setRawText(CLEAN_SAMPLE_ICS);
    setSourceName('q1-product-schedule.ics');
    setByteSize(new Blob([CLEAN_SAMPLE_ICS]).size);
    setActiveTab('events');
    setSearchQuery('');
    setFilter('all');
    setHighlightedLine(null);
    showToast('Loaded sample .ics calendar with 7 events.');
    window.setTimeout(() => {
      document.getElementById('results-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const loadIssuesSample = () => {
    setFileError(null);
    setRawText(ISSUES_SAMPLE_ICS);
    setSourceName('validator-test-issues.ics');
    setByteSize(new Blob([ISSUES_SAMPLE_ICS]).size);
    setActiveTab('validator');
    setSearchQuery('');
    setFilter('all');
    setHighlightedLine(null);
    showToast('Loaded validator demo — review flagged issues.');
    window.setTimeout(() => {
      document.getElementById('results-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleClear = () => {
    setRawText('');
    setSourceName('');
    setByteSize(0);
    setFileError(null);
    setSearchQuery('');
    setFilter('all');
    setHighlightedLine(null);
    setActiveTab('events');
  };

  const handleExportCsv = (eventsToExport = filteredEvents) => {
    if (eventsToExport.length === 0) return;
    const csv = eventsToCsv(eventsToExport, true);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const baseName = sourceName
      ? sourceName.replace(/\.(ics|ical|ifb|icalendar|txt)$/i, '')
      : 'calendar-events';
    const link = document.createElement('a');
    link.href = url;
    link.download = `${baseName}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(
      `Exported ${eventsToExport.length} ${eventsToExport.length === 1 ? 'event' : 'events'} to CSV.`,
    );
  };

  const handleCopyCsv = async () => {
    if (filteredEvents.length === 0) return;
    const csv = eventsToCsv(filteredEvents, false);
    try {
      await navigator.clipboard.writeText(csv);
      showToast(
        `Copied ${filteredEvents.length} ${filteredEvents.length === 1 ? 'event' : 'events'} as CSV.`,
      );
    } catch {
      showToast('Clipboard access unavailable — use Export CSV to download.');
    }
  };

  const handleJumpToLine = (line: number) => {
    setHighlightedLine(line);
    setActiveTab('raw');
    document.getElementById('results-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scoreTone = parsed
    ? parsed.validation.score >= 90
      ? 'text-emerald-700'
      : parsed.validation.score >= 70
        ? 'text-amber-700'
        : 'text-red-700'
    : 'text-[#0A0C10]';

  const showCookieBanner = cookieConsent === null || bannerForcedOpen;

  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-clip bg-[#FBFBFD] text-[#0A0C10]">
      <Header
        currentPath={pathname}
        hasEvents={Boolean(parsed && parsed.events.length > 0)}
        onNavigate={(path) => handleNavigate(path)}
        onLoadSample={loadCleanSample}
        onExportCsv={() => handleExportCsv(filteredEvents)}
      />

      <div className="flex-1">
        {route.name === 'blog' && <BlogPage onNavigate={(path) => handleNavigate(path)} />}
        {route.name === 'blog-post' && (
          <BlogPage slug={route.slug} onNavigate={(path) => handleNavigate(path)} />
        )}
        {route.name === 'about' && <AboutPage onNavigate={(path) => handleNavigate(path)} />}
        {route.name === 'privacy' && (
          <PrivacyPage
            onOpenCookiePreferences={handleOpenCookiePreferences}
            onNavigate={(path) => handleNavigate(path)}
          />
        )}
        {route.name === 'contact' && <ContactPage onShowToast={showToast} />}
        {route.name === 'not-found' && (
          <main className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8 sm:py-32 animate-fade-rise">
            <p className="font-mono text-xs font-medium text-[#868C98]">404</p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0C10] sm:text-4xl">
              Page not found
            </h1>
            <p className="mt-3 text-[16px] text-[#525866]">
              We couldn’t find <code className="font-mono text-sm text-[#0A0C10]">{route.path}</code>.
              Head back to open your calendar file.
            </p>
            <button
              type="button"
              onClick={() => handleNavigate('/')}
              className="mt-8 inline-flex h-11 items-center rounded-full bg-[#0055FF] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0044CC] cursor-pointer"
            >
              Back to ICS Viewer
            </button>
          </main>
        )}

        {route.name === 'home' && (
          <>
            <main className="mx-auto max-w-6xl px-5 sm:px-8">
              {/* Centered Gallery Hero */}
              <section className="pt-14 pb-12 text-center sm:pt-24 sm:pb-16">
                <p className="animate-fade-rise text-xs font-medium text-[#525866]">
                  ICS Viewer Online · Free &amp; private in your browser
                </p>

                <h1 className="animate-fade-rise-delay-1 mx-auto mt-5 max-w-4xl font-display text-[clamp(2.35rem,5.8vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.038em] text-[#0A0C10] text-balance">
                  Open any .ics file in seconds.
                </h1>

                <p className="animate-fade-rise-delay-1 mx-auto mt-5 max-w-xl text-[16px] leading-[1.6] text-[#525866] sm:text-[18px]">
                  Inspect events, validate RFC 5545 errors, and export to CSV. Parsed completely on
                  your device — nothing is ever uploaded.
                </p>

                <div className="animate-fade-rise-delay-2 mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
                  {parsed && parsed.events.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => handleExportCsv(filteredEvents)}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0055FF] px-7 text-[15px] font-medium text-white shadow-[0_12px_28px_-10px_rgba(0,85,255,0.5)] transition-all duration-150 hover:bg-[#0044CC] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                    >
                      Export CSV ({filteredEvents.length})
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openPickerRef.current?.()}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0055FF] px-7 text-[15px] font-medium text-white shadow-[0_12px_28px_-10px_rgba(0,85,255,0.5)] transition-all duration-150 hover:bg-[#0044CC] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                    >
                      <Upload className="h-4 w-4" strokeWidth={2} />
                      Choose .ics file
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={loadCleanSample}
                    className="text-[14px] font-medium text-[#525866] transition-colors hover:text-[#0A0C10] hover:underline hover:underline-offset-4 whitespace-nowrap cursor-pointer"
                  >
                    or try a sample calendar
                  </button>
                </div>
              </section>

              {/* Hero Centerpiece Workspace */}
              <div className="animate-fade-rise-delay-2 mx-auto max-w-5xl">
                <InputWorkspace
                  mode={inputMode}
                  onModeChange={setInputMode}
                  rawText={rawText}
                  onRawTextChange={handleRawTextChange}
                  sourceName={sourceName}
                  byteSize={byteSize}
                  hasData={rawText.trim().length > 0}
                  onLoadCleanSample={loadCleanSample}
                  onLoadIssuesSample={loadIssuesSample}
                  onClear={handleClear}
                  fileError={fileError}
                  onFileError={setFileError}
                  openPickerRef={openPickerRef}
                />
              </div>

              {/* Parsed Results OR Asymmetric Bento Feature Showcase */}
              {parsed ? (
                <div id="results-panel" className="mx-auto mt-10 max-w-5xl scroll-mt-24 animate-panel-in">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-2 text-sm text-[#525866]">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      {parsed.meta.calendarName && (
                        <>
                          <span className="font-semibold text-[#0A0C10]">
                            {parsed.meta.calendarName}
                          </span>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                        </>
                      )}
                      <span className="tabular-nums">
                        {parsed.events.length} {parsed.events.length === 1 ? 'event' : 'events'}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className={`font-medium tabular-nums ${scoreTone}`}>
                        Score {parsed.validation.score}/100
                      </span>
                      {parsed.meta.version && (
                        <>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono text-xs tabular-nums">
                            v{parsed.meta.version}
                          </span>
                        </>
                      )}
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="tabular-nums">{formatBytes(byteSize)}</span>
                    </div>

                    {(parsed.validation.errors > 0 || parsed.validation.warnings > 0) && (
                      <button
                        type="button"
                        onClick={() => setActiveTab('validator')}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-800 hover:underline cursor-pointer tabular-nums"
                      >
                        <AlertCircle className="h-3.5 w-3.5" />
                        {parsed.validation.errors > 0
                          ? `${parsed.validation.errors} ${parsed.validation.errors === 1 ? 'error' : 'errors'}`
                          : `${parsed.validation.warnings} ${parsed.validation.warnings === 1 ? 'warning' : 'warnings'}`}
                        {' — '}inspect in Validator
                      </button>
                    )}
                  </div>

                  <div className="surface-hero rounded-[28px] overflow-hidden">
                    <div
                      role="tablist"
                      aria-label="ICS inspection views"
                      className="flex items-center gap-7 overflow-x-auto border-b border-slate-900/[0.06] px-5 sm:px-8"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'events'}
                        onClick={() => setActiveTab('events')}
                        className={`inline-flex h-14 items-center gap-2 border-b-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeTab === 'events'
                            ? 'border-[#0055FF] text-[#0A0C10]'
                            : 'border-transparent text-[#868C98] hover:text-[#0A0C10]'
                        }`}
                      >
                        <TableProperties className="h-4 w-4" />
                        Events
                        <span className="font-mono text-xs tabular-nums text-[#868C98]">
                          {parsed.events.length}
                        </span>
                      </button>

                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'validator'}
                        onClick={() => setActiveTab('validator')}
                        className={`inline-flex h-14 items-center gap-2 border-b-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeTab === 'validator'
                            ? 'border-[#0055FF] text-[#0A0C10]'
                            : 'border-transparent text-[#868C98] hover:text-[#0A0C10]'
                        }`}
                      >
                        <ShieldCheck className="h-4 w-4" />
                        Validator
                        <span className={`font-mono text-xs tabular-nums ${scoreTone}`}>
                          {parsed.validation.score}
                        </span>
                      </button>

                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'raw'}
                        onClick={() => setActiveTab('raw')}
                        className={`inline-flex h-14 items-center gap-2 border-b-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeTab === 'raw'
                            ? 'border-[#0055FF] text-[#0A0C10]'
                            : 'border-transparent text-[#868C98] hover:text-[#0A0C10]'
                        }`}
                      >
                        <Code2 className="h-4 w-4" />
                        Raw ICS
                        <span className="font-mono text-xs tabular-nums text-[#868C98]">
                          {parsed.rawLines.length}
                        </span>
                      </button>
                    </div>

                    {activeTab === 'events' && (
                      <EventsTable
                        events={parsed.events}
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        filter={filter}
                        onFilterChange={setFilter}
                        filteredEvents={filteredEvents}
                        onExportFiltered={() => handleExportCsv(filteredEvents)}
                        onCopyCsv={handleCopyCsv}
                        onJumpToLine={handleJumpToLine}
                      />
                    )}

                    {activeTab === 'validator' && (
                      <ValidatorPanel
                        validation={parsed.validation}
                        onJumpToLine={handleJumpToLine}
                      />
                    )}

                    {activeTab === 'raw' && (
                      <RawIcsViewer
                        rawText={rawText}
                        rawLines={parsed.rawLines}
                        lineSeverityMap={parsed.lineSeverityMap}
                        highlightedLine={highlightedLine}
                      />
                    )}
                  </div>
                </div>
              ) : (
                <section
                  aria-label="Capabilities overview"
                  className="mx-auto mt-16 max-w-5xl sm:mt-24"
                >
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="surface-card surface-card-interactive flex flex-col justify-between rounded-[28px] p-7 sm:p-10 lg:col-span-7">
                      <div>
                        <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#0A0C10]">
                          Every event, instantly readable
                        </h2>
                        <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#525866]">
                          Unfolds RFC 5545 lines and formats UTC, TZID, and all-day schedules into a
                          sortable, searchable table ready for CSV export.
                        </p>
                      </div>

                      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-900/[0.06] bg-[#FAFAFC]">
                        <div className="min-w-[300px]">
                          <div className="grid grid-cols-12 gap-3 border-b border-slate-900/[0.06] px-4 py-2.5 text-[11px] font-semibold text-[#868C98]">
                            <span className="col-span-5">Title</span>
                            <span className="col-span-4">Start</span>
                            <span className="col-span-3">Location</span>
                          </div>
                          <div className="divide-y divide-slate-900/[0.05] text-xs">
                            <div className="grid grid-cols-12 gap-3 px-4 py-3">
                              <span className="col-span-5 truncate font-medium text-[#0A0C10]">
                                Winter Design Summit
                              </span>
                              <span className="col-span-4 font-mono tabular-nums text-[#525866] truncate">
                                Jan 18 · All day
                              </span>
                              <span className="col-span-3 truncate text-[#868C98]">Boston</span>
                            </div>
                            <div className="grid grid-cols-12 gap-3 px-4 py-3">
                              <span className="col-span-5 truncate font-medium text-[#0A0C10]">
                                Q1 Roadmap Kickoff
                              </span>
                              <span className="col-span-4 font-mono tabular-nums text-[#525866] truncate">
                                Jan 4 · 3:00 PM
                              </span>
                              <span className="col-span-3 truncate text-[#868C98]">Room 2</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="surface-card surface-card-interactive flex flex-col justify-between rounded-[28px] p-7 sm:p-10 lg:col-span-5">
                      <div>
                        <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#0A0C10]">
                          Catch broken lines before importing
                        </h2>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-[#525866]">
                          Flags missing DTSTART, UID, or SUMMARY fields and malformed syntax with
                          exact line numbers and a clear score.
                        </p>
                      </div>

                      <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-slate-900/[0.06] bg-[#FAFAFC] p-5">
                        <div>
                          <p className="text-xs text-[#868C98]">Sample check</p>
                          <p className="mt-1 font-display text-3xl font-bold tabular-nums tracking-tight text-emerald-700">
                            100
                            <span className="ml-1 font-mono text-sm font-normal text-[#868C98]">
                              / 100
                            </span>
                          </p>
                          <button
                            type="button"
                            onClick={loadIssuesSample}
                            className="mt-2 text-xs font-medium text-[#0055FF] hover:underline cursor-pointer"
                          >
                            Try validator demo →
                          </button>
                        </div>
                        <svg
                          viewBox="0 0 64 64"
                          className="h-16 w-16 shrink-0 -rotate-90"
                          aria-hidden="true"
                        >
                          <circle cx="32" cy="32" r="26" fill="none" stroke="#E5E9F0" strokeWidth="5" />
                          <circle
                            cx="32"
                            cy="32"
                            r="26"
                            fill="none"
                            stroke="#059669"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeDasharray={163.36}
                            strokeDashoffset={0}
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-900/[0.06] pt-10 text-center sm:grid-cols-3 sm:divide-x sm:divide-slate-900/[0.07] sm:gap-0">
                    <div className="sm:px-6">
                      <p className="font-display text-sm font-semibold text-[#0A0C10]">
                        Zero uploads
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#868C98]">
                        Runs 100% inside your browser tab.
                      </p>
                    </div>
                    <div className="sm:px-6">
                      <p className="font-display text-sm font-semibold text-[#0A0C10]">
                        No account needed
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#868C98]">
                        Open, inspect, and leave — completely free.
                      </p>
                    </div>
                    <div className="sm:px-6">
                      <p className="font-display text-sm font-semibold text-[#0A0C10]">
                        Excel-ready CSV
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#868C98]">
                        UTF-8 exports with safe quoting &amp; filters.
                      </p>
                    </div>
                  </div>
                </section>
              )}
            </main>

            <SeoSections />

            {/* Editorial Blog Teaser */}
            <section
              aria-labelledby="latest-guides-heading"
              className="border-t border-slate-900/[0.06] bg-[#F4F5F8] py-20 sm:py-24"
            >
              <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2
                      id="latest-guides-heading"
                      className="font-display text-2xl font-bold tracking-[-0.025em] text-[#0A0C10] sm:text-3xl"
                    >
                      Guides from the blog
                    </h2>
                    <p className="mt-1.5 text-[15px] text-[#525866]">
                      Deep dives on fixing broken .ics imports, timezones, and calendar safety.
                    </p>
                  </div>
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate('/blog');
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0055FF] hover:text-[#0044CC] whitespace-nowrap"
                  >
                    View all articles
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {BLOG_POSTS.slice(0, 3).map((post) => (
                    <a
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(`/blog/${post.slug}`);
                      }}
                      className="surface-card surface-card-interactive flex flex-col justify-between rounded-[24px] p-7"
                    >
                      <div>
                        <p className="text-xs text-[#868C98]">
                          {post.category} · {post.readTime}
                        </p>
                        <h3 className="mt-3 font-display text-[17px] font-semibold leading-snug text-[#0A0C10]">
                          {post.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#525866] line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                      <span className="mt-5 text-xs font-medium text-[#0055FF]">
                        Read guide →
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      <Footer
        onNavigate={handleNavigate}
        onOpenCookiePreferences={handleOpenCookiePreferences}
      />

      <CookieBanner
        visible={showCookieBanner}
        onAccept={() => handleSaveConsent('accepted')}
        onDecline={() => handleSaveConsent('declined')}
        onOpenPrivacy={() => handleNavigate('/privacy')}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`animate-toast-in fixed left-1/2 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-full bg-[#0A0C10] px-5 py-3 text-xs font-medium text-white shadow-[0_14px_34px_-10px_rgba(10,12,16,0.45)] ${
            showCookieBanner ? 'bottom-28 sm:bottom-24' : 'bottom-6'
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="truncate">{toast}</span>
        </div>
      )}
    </div>
  );
}
