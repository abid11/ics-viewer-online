import { ClipboardPaste, FileCheck2, Lock, RotateCcw, Upload } from 'lucide-react';
import { type ChangeEvent, type DragEvent, type MutableRefObject, useEffect, useRef, useState } from 'react';
import { formatBytes } from '../lib/icsParser';

export type InputMode = 'upload' | 'paste';

interface InputWorkspaceProps {
  mode: InputMode;
  onModeChange: (mode: InputMode) => void;
  rawText: string;
  onRawTextChange: (text: string, sourceName?: string, byteSize?: number) => void;
  sourceName: string;
  byteSize: number;
  hasData: boolean;
  onLoadCleanSample: () => void;
  onLoadIssuesSample: () => void;
  onClear: () => void;
  fileError: string | null;
  onFileError: (msg: string | null) => void;
  openPickerRef?: MutableRefObject<(() => void) | null>;
}

const ACCEPTED_EXTENSIONS = ['.ics', '.ical', '.ifb', '.icalendar', '.txt'];

export function InputWorkspace({
  mode,
  onModeChange,
  rawText,
  onRawTextChange,
  sourceName,
  byteSize,
  hasData,
  onLoadCleanSample,
  onLoadIssuesSample,
  onClear,
  fileError,
  onFileError,
  openPickerRef,
}: InputWorkspaceProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (openPickerRef) {
      openPickerRef.current = () => {
        if (mode !== 'upload') {
          onModeChange('upload');
          window.setTimeout(() => fileInputRef.current?.click(), 30);
        } else {
          fileInputRef.current?.click();
        }
      };
    }
  }, [openPickerRef, mode, onModeChange]);

  const readFile = (file: File) => {
    onFileError(null);
    const lowerName = file.name.toLowerCase();
    const isAllowedExt = ACCEPTED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    const isTextLike =
      file.type.includes('calendar') || file.type.startsWith('text/') || file.type === '';

    if (!isAllowedExt && !isTextLike) {
      onFileError(`"${file.name}" does not look like an .ics calendar file.`);
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      onFileError('Please select a file smaller than 15 MB for smooth in-browser parsing.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      if (!content.trim()) {
        onFileError(`"${file.name}" is empty.`);
        return;
      }
      onRawTextChange(content, file.name, file.size);
    };
    reader.onerror = () => {
      onFileError(`Could not read "${file.name}" in your browser.`);
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) readFile(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) readFile(file);
    e.target.value = '';
  };

  return (
    <section
      id="workspace"
      aria-label="ICS file input workspace"
      className="scroll-mt-24 surface-hero rounded-[28px] overflow-hidden"
    >
      {/* Hidden global file input so Hero CTA works from either mode */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".ics,.ical,.ifb,.icalendar,text/calendar"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Minimal Top Bar */}
      <div className="flex flex-col gap-3 border-b border-slate-900/[0.06] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div
          role="tablist"
          aria-label="Input method"
          className="inline-flex w-fit items-center gap-1 rounded-full bg-[#F2F3F7] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'upload'}
            onClick={() => onModeChange('upload')}
            className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
              mode === 'upload'
                ? 'bg-white text-[#0A0C10] shadow-[0_1px_3px_rgba(10,12,16,0.08)]'
                : 'text-[#525866] hover:text-[#0A0C10]'
            }`}
          >
            <Upload className="h-3.5 w-3.5" />
            Drop file
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'paste'}
            onClick={() => onModeChange('paste')}
            className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
              mode === 'paste'
                ? 'bg-white text-[#0A0C10] shadow-[0_1px_3px_rgba(10,12,16,0.08)]'
                : 'text-[#525866] hover:text-[#0A0C10]'
            }`}
          >
            <ClipboardPaste className="h-3.5 w-3.5" />
            Paste text
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs">
          <button
            type="button"
            onClick={onLoadCleanSample}
            className="font-medium text-[#0055FF] transition-colors hover:text-[#0044CC] hover:underline hover:underline-offset-4 whitespace-nowrap cursor-pointer"
          >
            Sample .ics
          </button>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <button
            type="button"
            onClick={onLoadIssuesSample}
            className="font-medium text-[#525866] transition-colors hover:text-[#0A0C10] hover:underline hover:underline-offset-4 whitespace-nowrap cursor-pointer"
          >
            Validator demo
          </button>
          {hasData && (
            <>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={onClear}
                className="inline-flex items-center gap-1 font-medium text-[#525866] transition-colors hover:text-red-700 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Clear
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Stage */}
      <div className="p-4 sm:p-6">
        {mode === 'upload' ? (
          <div
            onDragEnter={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              if (e.currentTarget === e.target) setIsDragging(false);
            }}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="Drop or select an ICS calendar file"
            className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-[20px] border border-dashed px-6 text-center transition-all duration-200 ${
              hasData ? 'py-8 sm:py-9' : 'py-14 sm:py-20'
            } ${
              isDragging
                ? 'scale-[1.008] border-[#0055FF] bg-[#F0F5FF]'
                : 'border-slate-900/15 bg-[#FAFAFC] hover:border-[#0055FF]/50 hover:bg-[#F5F8FF]/60'
            }`}
          >
            {/* Crafted minimalist calendar sheet emblem */}
            <div
              className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-900/[0.06] bg-white shadow-[0_8px_20px_-8px_rgba(10,12,16,0.12)] transition-transform duration-200 ${
                isDragging ? '-translate-y-1 scale-105' : 'group-hover:-translate-y-0.5'
              }`}
            >
              {hasData ? (
                <FileCheck2 className="h-6 w-6 text-emerald-600" strokeWidth={1.75} />
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-6 w-6 text-[#0055FF]"
                >
                  <rect
                    x="3.5"
                    y="5.5"
                    width="17"
                    height="15"
                    rx="3.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <path
                    d="M3.5 10h17"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8.5 3.5v4M15.5 3.5v4"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 13.2v4.3M10.1 15.1 12 13.2l1.9 1.9"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>

            {hasData ? (
              <>
                <p className="font-display text-lg font-semibold tracking-[-0.015em] text-[#0A0C10]">
                  {sourceName || 'Pasted calendar'}
                </p>
                <p className="mt-1.5 text-sm text-[#525866] tabular-nums">
                  {formatBytes(byteSize)} · Click or drop another .ics file to replace
                </p>
              </>
            ) : (
              <>
                <p className="font-display text-xl font-semibold tracking-[-0.02em] text-[#0A0C10] sm:text-2xl">
                  Drop your .ics file here
                </p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#525866]">
                  Or click anywhere in this area to browse your device. Supports .ics, .ical, .ifb,
                  and .icalendar files up to 15 MB.
                </p>
              </>
            )}

            <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-[#868C98]">
              <Lock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              <span>Parsed locally in your browser — nothing is uploaded</span>
            </p>
          </div>
        ) : (
          <div className="animate-panel-in">
            <label htmlFor="ics-paste-input" className="sr-only">
              Paste raw .ics calendar content
            </label>
            <textarea
              id="ics-paste-input"
              value={rawText}
              onChange={(e) => {
                onFileError(null);
                const val = e.target.value;
                onRawTextChange(val, 'Pasted ICS text', new Blob([val]).size);
              }}
              placeholder={`BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Your Team//Schedule//EN\nBEGIN:VEVENT\nUID:launch-2027@example.com\nDTSTART:20270115T140000Z\nDTEND:20270115T150000Z\nSUMMARY:Product Launch Sync\nLOCATION:Studio Room B\nEND:VEVENT\nEND:VCALENDAR`}
              rows={9}
              spellCheck={false}
              className="w-full rounded-[20px] border border-slate-900/10 bg-[#FAFAFC] p-5 font-mono text-xs leading-relaxed text-[#0A0C10] placeholder:text-slate-400 transition-colors focus:border-[#0055FF]/60 focus:bg-white focus:outline-none sm:text-[13px]"
            />
            <div className="mt-3.5 flex flex-col gap-2 px-1 text-xs text-[#868C98] sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                Parsed live in your browser — nothing leaves your device
              </span>
              {rawText.length > 0 && (
                <span className="font-mono tabular-nums text-[#525866]">
                  {rawText.split(/\r\n|\r|\n/).length} lines · {formatBytes(byteSize)}
                </span>
              )}
            </div>
          </div>
        )}

        {fileError && (
          <p
            role="alert"
            className="mt-4 rounded-2xl border border-red-200/80 bg-red-50/80 px-4 py-3 text-sm text-red-800"
          >
            {fileError}
          </p>
        )}
      </div>
    </section>
  );
}
