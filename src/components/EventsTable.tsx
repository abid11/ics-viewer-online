import {
  AlertCircle,
  AlertTriangle,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  Search,
  X,
} from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';
import type { CalendarEvent } from '../lib/icsParser';

export type EventFilter = 'all' | 'upcoming' | 'past' | 'allday' | 'issues';
type SortField = 'start' | 'summary' | 'location';
type SortDir = 'asc' | 'desc';

interface EventsTableProps {
  events: CalendarEvent[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filter: EventFilter;
  onFilterChange: (value: EventFilter) => void;
  filteredEvents: CalendarEvent[];
  onExportFiltered: () => void;
  onCopyCsv: () => void;
  onJumpToLine: (line: number) => void;
}

export function EventsTable({
  events,
  searchQuery,
  onSearchChange,
  filter,
  onFilterChange,
  filteredEvents,
  onExportFiltered,
  onCopyCsv,
  onJumpToLine,
}: EventsTableProps) {
  const [sortField, setSortField] = useState<SortField>('start');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const counts = useMemo(() => {
    const now = Date.now();
    return {
      all: events.length,
      upcoming: events.filter((e) => e.start?.date && e.start.date.getTime() >= now).length,
      past: events.filter((e) => e.start?.date && e.start.date.getTime() < now).length,
      allday: events.filter((e) => e.isAllDay).length,
      issues: events.filter((e) => e.errorCount > 0 || e.warningCount > 0).length,
    };
  }, [events]);

  const sortedEvents = useMemo(() => {
    const copy = [...filteredEvents];
    copy.sort((a, b) => {
      let cmp = 0;
      if (sortField === 'start') {
        const at = a.start?.date?.getTime() ?? Number.MAX_SAFE_INTEGER;
        const bt = b.start?.date?.getTime() ?? Number.MAX_SAFE_INTEGER;
        cmp = at - bt;
      } else if (sortField === 'summary') {
        cmp = (a.summary || '').localeCompare(b.summary || '');
      } else if (sortField === 'location') {
        cmp = (a.location || '').localeCompare(b.location || '');
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return copy;
  }, [filteredEvents, sortField, sortDir]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />;
    }
    return sortDir === 'asc' ? (
      <ChevronUp className="h-3.5 w-3.5 text-[#0055FF]" />
    ) : (
      <ChevronDown className="h-3.5 w-3.5 text-[#0055FF]" />
    );
  };

  const filterTabs: Array<{ id: EventFilter; label: string; count: number }> = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'upcoming', label: 'Upcoming', count: counts.upcoming },
    { id: 'past', label: 'Past', count: counts.past },
    { id: 'allday', label: 'All-day', count: counts.allday },
    { id: 'issues', label: 'Issues', count: counts.issues },
  ];

  const isFiltered = searchQuery.trim().length > 0 || filter !== 'all';

  return (
    <div className="animate-panel-in">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-slate-900/[0.06] px-5 py-5 sm:px-8 sm:py-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search title, location, description, or UID…"
              aria-label="Search calendar events"
              className="h-11 w-full rounded-full border border-slate-900/10 bg-[#F7F8FB] pl-10 pr-10 text-sm text-[#0A0C10] placeholder:text-[#868C98] transition-all focus:border-[#0055FF]/60 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-200/60 hover:text-[#0A0C10] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onCopyCsv}
              disabled={sortedEvents.length === 0}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-900/10 bg-white px-4 text-xs font-medium text-[#0A0C10] transition-all duration-150 hover:bg-slate-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5 text-[#525866]" />
              Copy CSV
            </button>
            <button
              type="button"
              onClick={onExportFiltered}
              disabled={sortedEvents.length === 0}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0055FF] px-5 text-xs font-medium text-white shadow-[0_6px_16px_-6px_rgba(0,85,255,0.45)] transition-all duration-150 hover:bg-[#0044CC] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              {isFiltered ? `Export CSV (${sortedEvents.length})` : 'Export CSV'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 rounded-full bg-[#F2F3F7] p-1">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-[#0A0C10] shadow-[0_1px_3px_rgba(10,12,16,0.08)]'
                    : 'text-[#525866] hover:text-[#0A0C10]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="tabular-nums text-[#868C98]">{tab.count}</span>
              </button>
            ))}
          </div>

          <p className="text-xs text-[#868C98] tabular-nums">
            Showing {sortedEvents.length} of {events.length} {events.length === 1 ? 'event' : 'events'}
          </p>
        </div>
      </div>

      {/* Empty States */}
      {events.length === 0 ? (
        <div className="px-6 py-20 text-center">
          <p className="font-display text-lg font-semibold text-[#0A0C10]">
            No VEVENT records found
          </p>
          <p className="mt-1.5 text-sm text-[#525866]">
            Open the Validator or Raw ICS tab to inspect why no events were parsed.
          </p>
        </div>
      ) : sortedEvents.length === 0 ? (
        <div className="px-6 py-20 text-center">
          <p className="font-display text-lg font-semibold text-[#0A0C10]">
            No events match your search
          </p>
          <p className="mt-1.5 text-sm text-[#525866]">
            Try clearing the search text or returning to All events.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onFilterChange('all');
            }}
            className="mt-5 inline-flex h-10 items-center rounded-full border border-slate-900/10 bg-white px-5 text-xs font-medium text-[#0A0C10] transition-colors hover:bg-slate-50 cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-900/[0.06] text-xs font-semibold text-[#868C98]">
                  <th className="py-3.5 pl-8 pr-4 w-[26%]">
                    <button
                      type="button"
                      onClick={() => toggleSort('summary')}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0A0C10] cursor-pointer whitespace-nowrap"
                    >
                      Title
                      {renderSortIcon('summary')}
                    </button>
                  </th>
                  <th className="px-4 py-3.5 w-[17%]">
                    <button
                      type="button"
                      onClick={() => toggleSort('start')}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0A0C10] cursor-pointer whitespace-nowrap"
                    >
                      Start
                      {renderSortIcon('start')}
                    </button>
                  </th>
                  <th className="px-4 py-3.5 w-[17%] whitespace-nowrap">End</th>
                  <th className="px-4 py-3.5 w-[18%]">
                    <button
                      type="button"
                      onClick={() => toggleSort('location')}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0A0C10] cursor-pointer whitespace-nowrap"
                    >
                      Location
                      {renderSortIcon('location')}
                    </button>
                  </th>
                  <th className="py-3.5 pl-4 pr-8 w-[22%] whitespace-nowrap">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/[0.05]">
                {sortedEvents.map((ev) => {
                  const isExpanded = expandedIndex === ev.index;
                  const titleText = ev.summary || '(Missing SUMMARY)';
                  return (
                    <Fragment key={ev.index}>
                      <tr
                        onClick={() => setExpandedIndex(isExpanded ? null : ev.index)}
                        className={`cursor-pointer transition-colors duration-150 ${
                          isExpanded ? 'bg-[#F5F8FF]/70' : 'hover:bg-[#FAFAFC]'
                        }`}
                      >
                        <td className="py-4 pl-8 pr-4 align-top">
                          <div className="flex items-start gap-2.5">
                            <ChevronDown
                              className={`mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180 text-[#0055FF]' : ''
                              }`}
                            />
                            <div className="min-w-0">
                              <p
                                className={`font-medium leading-snug ${
                                  ev.hasMissingSummary ? 'text-amber-800 italic' : 'text-[#0A0C10]'
                                }`}
                              >
                                {titleText}
                              </p>
                              {(ev.errorCount > 0 || ev.warningCount > 0) && (
                                <p className="mt-1 inline-flex items-center gap-1 text-xs">
                                  {ev.errorCount > 0 ? (
                                    <span className="inline-flex items-center gap-1 text-red-700 font-medium">
                                      <AlertCircle className="h-3 w-3" />
                                      {ev.errorCount} {ev.errorCount === 1 ? 'error' : 'errors'}
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
                                      <AlertTriangle className="h-3 w-3" />
                                      {ev.warningCount} {ev.warningCount === 1 ? 'warning' : 'warnings'}
                                    </span>
                                  )}
                                </p>
                              )}
                              {ev.rrule && ev.errorCount === 0 && ev.warningCount === 0 && (
                                <p className="mt-0.5 text-xs text-[#868C98]">Recurring</p>
                              )}
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4 align-top font-mono text-xs tabular-nums">
                          {ev.hasMissingDtstart ? (
                            <span className="text-red-700 font-medium">Missing DTSTART</span>
                          ) : ev.start?.valid ? (
                            <>
                              <p className="text-[#0A0C10]">{ev.start.formattedDate}</p>
                              <p className="mt-0.5 text-[#868C98]">{ev.start.formattedTime}</p>
                            </>
                          ) : (
                            <span className="text-red-700">{ev.startRaw}</span>
                          )}
                        </td>

                        <td className="px-4 py-4 align-top font-mono text-xs tabular-nums">
                          {ev.end ? (
                            ev.end.valid ? (
                              <>
                                <p className="text-[#0A0C10]">{ev.end.formattedDate}</p>
                                <p className="mt-0.5 text-[#868C98]">{ev.end.formattedTime}</p>
                              </>
                            ) : (
                              <span className="text-red-700">{ev.endRaw}</span>
                            )
                          ) : (
                            <span className="text-slate-300">—</span>
                          )}
                        </td>

                        <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#525866]">
                          {ev.location ? (
                            <span className="line-clamp-2 break-words">{ev.location}</span>
                          ) : (
                            <span className="text-slate-300">—</span>
                          )}
                        </td>

                        <td className="py-4 pl-4 pr-8 align-top text-xs leading-relaxed text-[#525866]">
                          {ev.description ? (
                            <span className="line-clamp-2 break-words">{ev.description}</span>
                          ) : (
                            <span className="text-slate-300">—</span>
                          )}
                        </td>
                      </tr>

                      {isExpanded && (
                        <tr className="bg-[#FAFAFC]">
                          <td colSpan={5} className="px-8 py-6 border-t border-slate-900/[0.04]">
                            <div className="animate-panel-in">
                              <EventDetailPanel ev={ev} onJumpToLine={onJumpToLine} />
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="divide-y divide-slate-900/[0.06] md:hidden">
            {sortedEvents.map((ev) => {
              const isExpanded = expandedIndex === ev.index;
              return (
                <div key={ev.index} className="px-5 py-5">
                  <button
                    type="button"
                    onClick={() => setExpandedIndex(isExpanded ? null : ev.index)}
                    className="flex w-full items-start justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p
                        className={`text-[15px] font-medium leading-snug ${
                          ev.hasMissingSummary ? 'text-amber-800 italic' : 'text-[#0A0C10]'
                        }`}
                      >
                        {ev.summary || '(Missing SUMMARY)'}
                      </p>
                      <p className="mt-1.5 font-mono text-xs tabular-nums text-[#525866]">
                        {ev.hasMissingDtstart
                          ? 'Missing DTSTART'
                          : ev.start?.formattedFull || ev.startRaw}
                      </p>
                      {ev.location && (
                        <p className="mt-1 text-xs text-[#868C98] break-words">{ev.location}</p>
                      )}
                      {ev.description && !isExpanded && (
                        <p className="mt-2 text-xs leading-relaxed text-[#525866] line-clamp-2">
                          {ev.description}
                        </p>
                      )}
                      {(ev.errorCount > 0 || ev.warningCount > 0) && (
                        <p className="mt-2 text-xs font-medium">
                          {ev.errorCount > 0 ? (
                            <span className="inline-flex items-center gap-1 text-red-700">
                              <AlertCircle className="h-3.5 w-3.5" />
                              {ev.errorCount} {ev.errorCount === 1 ? 'error' : 'errors'}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-amber-700">
                              <AlertTriangle className="h-3.5 w-3.5" />
                              {ev.warningCount} {ev.warningCount === 1 ? 'warning' : 'warnings'}
                            </span>
                          )}
                        </p>
                      )}
                    </div>
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[#0055FF]' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-900/[0.06] animate-panel-in">
                      <EventDetailPanel ev={ev} onJumpToLine={onJumpToLine} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function EventDetailPanel({
  ev,
  onJumpToLine,
}: {
  ev: CalendarEvent;
  onJumpToLine: (line: number) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-x-8 gap-y-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-medium text-[#868C98]">UID</p>
          <p className="mt-1 break-all font-mono text-[#0A0C10]">
            {ev.uid || <span className="text-amber-700">Missing UID</span>}
          </p>
        </div>
        <div>
          <p className="font-medium text-[#868C98]">Duration</p>
          <p className="mt-1 font-mono tabular-nums text-[#0A0C10]">{ev.durationLabel}</p>
        </div>
        <div>
          <p className="font-medium text-[#868C98]">Status</p>
          <p className="mt-1 text-[#0A0C10]">{ev.status || '—'}</p>
        </div>
        <div>
          <p className="font-medium text-[#868C98]">Source lines</p>
          <button
            type="button"
            onClick={() => onJumpToLine(ev.startLine)}
            className="mt-1 font-mono tabular-nums text-[#0055FF] hover:underline cursor-pointer"
          >
            Lines {ev.startLine}–{ev.endLine}
          </button>
        </div>
        {ev.organizer && (
          <div>
            <p className="font-medium text-[#868C98]">Organizer</p>
            <p className="mt-1 text-[#0A0C10] break-words">{ev.organizer}</p>
          </div>
        )}
        {ev.categories && (
          <div>
            <p className="font-medium text-[#868C98]">Categories</p>
            <p className="mt-1 text-[#0A0C10]">{ev.categories}</p>
          </div>
        )}
        {ev.rrule && (
          <div className="sm:col-span-2">
            <p className="font-medium text-[#868C98]">Recurrence (RRULE)</p>
            <p className="mt-1 break-all font-mono text-[#0A0C10]">{ev.rrule}</p>
          </div>
        )}
        {ev.url && (
          <div className="sm:col-span-2">
            <p className="font-medium text-[#868C98]">Event URL</p>
            {/^https?:\/\//i.test(ev.url) ? (
              <a
                href={ev.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 break-all text-[#0055FF] hover:underline"
              >
                {ev.url}
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            ) : (
              <p className="mt-1 break-all text-[#0A0C10]">{ev.url}</p>
            )}
          </div>
        )}
      </div>

      {ev.description && (
        <div>
          <p className="text-xs font-medium text-[#868C98]">Full description</p>
          <p className="mt-1.5 whitespace-pre-wrap break-words text-sm leading-relaxed text-[#2C313A]">
            {ev.description}
          </p>
        </div>
      )}

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-medium text-[#868C98]">Raw VEVENT block</p>
          <button
            type="button"
            onClick={() => onJumpToLine(ev.startLine)}
            className="text-xs font-medium text-[#0055FF] hover:underline cursor-pointer"
          >
            Inspect in Raw ICS
          </button>
        </div>
        <pre className="max-h-56 overflow-auto rounded-2xl border border-slate-900/[0.06] bg-white p-4 font-mono text-xs leading-relaxed text-[#363B47]">
          {ev.rawBlock}
        </pre>
      </div>
    </div>
  );
}
