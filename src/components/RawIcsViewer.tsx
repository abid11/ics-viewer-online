import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { IssueSeverity } from '../lib/icsParser';

interface RawIcsViewerProps {
  rawText: string;
  rawLines: string[];
  lineSeverityMap: Record<number, IssueSeverity>;
  highlightedLine: number | null;
}

export function RawIcsViewer({
  rawText,
  rawLines,
  lineSeverityMap,
  highlightedLine,
}: RawIcsViewerProps) {
  const [copied, setCopied] = useState(false);
  const lineRefs = useRef<Record<number, HTMLDivElement | null>>({});

  useEffect(() => {
    if (highlightedLine && lineRefs.current[highlightedLine]) {
      lineRefs.current[highlightedLine]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [highlightedLine]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="animate-panel-in">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/[0.06] px-5 py-4 sm:px-8">
        <p className="text-xs text-[#525866] tabular-nums">
          {rawLines.length} source {rawLines.length === 1 ? 'line' : 'lines'}
          {highlightedLine ? (
            <>
              <span aria-hidden="true"> · </span>
              <span className="font-medium text-[#0055FF]">Line {highlightedLine} selected</span>
            </>
          ) : null}
        </p>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-900/10 bg-white px-4 text-xs font-medium text-[#0A0C10] transition-colors hover:bg-slate-50 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#525866]" />
              Copy raw ICS
            </>
          )}
        </button>
      </div>

      <div className="max-h-[560px] overflow-auto bg-[#0D1117] py-4 font-mono text-xs leading-6 text-slate-200 sm:text-[13px]">
        {rawLines.map((line, idx) => {
          const lineNum = idx + 1;
          const severity = lineSeverityMap[lineNum];
          const isFocused = highlightedLine === lineNum;

          let rowBg = '';
          if (isFocused) {
            rowBg = 'bg-blue-500/25';
          } else if (severity === 'error') {
            rowBg = 'bg-red-500/18';
          } else if (severity === 'warning') {
            rowBg = 'bg-amber-500/14';
          }

          return (
            <div
              key={lineNum}
              ref={(el) => {
                lineRefs.current[lineNum] = el;
              }}
              className={`flex px-5 transition-colors sm:px-8 ${rowBg}`}
            >
              <span className="mr-5 w-10 shrink-0 select-none text-right text-slate-500 tabular-nums">
                {lineNum}
              </span>
              <span className="whitespace-pre text-slate-100">{line || ' '}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
