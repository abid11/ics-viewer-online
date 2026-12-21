import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { useState } from 'react';
import type { IssueSeverity, ValidationSummary } from '../lib/icsParser';

interface ValidatorPanelProps {
  validation: ValidationSummary;
  onJumpToLine: (line: number) => void;
}

type IssueFilter = 'all' | IssueSeverity;

export function ValidatorPanel({ validation, onJumpToLine }: ValidatorPanelProps) {
  const [severityFilter, setSeverityFilter] = useState<IssueFilter>('all');

  const filteredIssues = validation.issues.filter((issue) =>
    severityFilter === 'all' ? true : issue.severity === severityFilter,
  );

  const scoreColorClass =
    validation.score >= 90
      ? 'text-emerald-700'
      : validation.score >= 70
        ? 'text-amber-700'
        : 'text-red-700';

  const strokeColor =
    validation.score >= 90 ? '#059669' : validation.score >= 70 ? '#D97706' : '#DC2626';

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (validation.score / 100) * circumference;

  return (
    <div className="animate-panel-in divide-y divide-slate-900/[0.06]">
      {/* Score Overview */}
      <div className="flex flex-col gap-8 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-6">
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
            <svg viewBox="0 0 88 88" className="h-24 w-24 -rotate-90" aria-hidden="true">
              <circle
                cx="44"
                cy="44"
                r={radius}
                fill="none"
                stroke="#EEF0F4"
                strokeWidth="6"
              />
              <circle
                cx="44"
                cy="44"
                r={radius}
                fill="none"
                stroke={strokeColor}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                className="transition-all duration-500 ease-out"
              />
            </svg>
            <span
              className={`absolute font-display text-2xl font-bold tabular-nums tracking-tight ${scoreColorClass}`}
            >
              {validation.score}
            </span>
          </div>

          <div>
            <p className="text-xs font-medium text-[#868C98]">RFC 5545 validation score</p>
            <p className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#0A0C10]">
              {validation.grade}
            </p>
            <p className="mt-1 text-sm text-[#525866] tabular-nums">
              {validation.errors} {validation.errors === 1 ? 'error' : 'errors'} ·{' '}
              {validation.warnings} {validation.warnings === 1 ? 'warning' : 'warnings'} ·{' '}
              {validation.info} {validation.info === 1 ? 'note' : 'notes'}
            </p>
          </div>
        </div>

        {validation.passedChecks.length > 0 && (
          <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {validation.passedChecks.map((check) => (
              <li key={check} className="flex items-center gap-2 text-xs text-[#525866]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" strokeWidth={1.85} />
                <span>{check}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Filter Toolbar & Issues List */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/[0.05] px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-1 rounded-full bg-[#F2F3F7] p-1">
            {(
              [
                { id: 'all', label: 'All', count: validation.issues.length },
                { id: 'error', label: 'Errors', count: validation.errors },
                { id: 'warning', label: 'Warnings', count: validation.warnings },
                { id: 'info', label: 'Notes', count: validation.info },
              ] as Array<{ id: IssueFilter; label: string; count: number }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSeverityFilter(tab.id)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  severityFilter === tab.id
                    ? 'bg-white text-[#0A0C10] shadow-[0_1px_3px_rgba(10,12,16,0.08)]'
                    : 'text-[#525866] hover:text-[#0A0C10]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="tabular-nums text-[#868C98]">{tab.count}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-[#868C98]">
            Select a line number to jump to it in Raw ICS view.
          </p>
        </div>

        {filteredIssues.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" strokeWidth={1.75} />
            <p className="mt-3 font-display text-base font-semibold text-[#0A0C10]">
              {severityFilter === 'all'
                ? 'No validation issues found'
                : `No ${severityFilter} items reported`}
            </p>
            <p className="mt-1 text-sm text-[#525866]">
              Every check in this category passed cleanly.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-900/[0.05]">
            {filteredIssues.map((issue) => (
              <li
                key={issue.id}
                className="px-5 py-5 transition-colors hover:bg-[#FAFAFC] sm:px-8"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="flex items-start gap-3">
                    {issue.severity === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    ) : issue.severity === 'warning' ? (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    ) : (
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#868C98]" />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#0A0C10]">{issue.message}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#525866]">
                        {issue.suggestion}
                      </p>
                      <p className="mt-2 text-xs text-[#868C98]">
                        <span
                          className={
                            issue.severity === 'error'
                              ? 'font-medium text-red-700'
                              : issue.severity === 'warning'
                                ? 'font-medium text-amber-700'
                                : 'text-[#525866]'
                          }
                        >
                          {issue.severity === 'error'
                            ? 'Error'
                            : issue.severity === 'warning'
                              ? 'Warning'
                              : 'Note'}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono">{issue.code}</span>
                      </p>
                    </div>
                  </div>

                  {issue.line && (
                    <button
                      type="button"
                      onClick={() => onJumpToLine(issue.line!)}
                      className="w-fit shrink-0 rounded-full border border-slate-900/10 bg-white px-3 py-1 font-mono text-xs tabular-nums text-[#0055FF] transition-colors hover:border-[#0055FF]/40 hover:bg-[#F0F5FF] cursor-pointer"
                    >
                      Line {issue.line}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
