export type IssueSeverity = 'error' | 'warning' | 'info';

export interface ValidationIssue {
  id: string;
  severity: IssueSeverity;
  code: string;
  message: string;
  suggestion: string;
  line?: number;
  endLine?: number;
  eventIndex?: number;
  eventSummary?: string;
}

export interface ParsedProperty {
  name: string;
  params: Record<string, string>;
  value: string;
  raw: string;
  line: number;
  endLine: number;
}

export interface ParsedDate {
  raw: string;
  date: Date | null;
  isAllDay: boolean;
  isUtc: boolean;
  tzid: string | null;
  valid: boolean;
  error?: string;
  formattedDate: string;
  formattedTime: string;
  formattedFull: string;
  iso: string;
}

export interface CalendarEvent {
  index: number;
  uid: string;
  summary: string;
  description: string;
  location: string;
  startRaw: string;
  endRaw: string;
  start: ParsedDate | null;
  end: ParsedDate | null;
  durationLabel: string;
  status: string;
  organizer: string;
  rrule: string;
  categories: string;
  url: string;
  dtstampRaw: string;
  isAllDay: boolean;
  hasMissingDtstart: boolean;
  hasMissingUid: boolean;
  hasMissingSummary: boolean;
  issueCount: number;
  errorCount: number;
  warningCount: number;
  startLine: number;
  endLine: number;
  properties: ParsedProperty[];
  rawBlock: string;
}

export interface CalendarMeta {
  prodid: string;
  version: string;
  calscale: string;
  method: string;
  calendarName: string;
  timezone: string;
  hasVCalendar: boolean;
  totalLines: number;
  foldedLineCount: number;
  componentCounts: {
    vevent: number;
    vtodo: number;
    vjournal: number;
    valarm: number;
    vtimezone: number;
  };
}

export interface ValidationSummary {
  score: number;
  grade: 'Excellent' | 'Good' | 'Fair' | 'Needs Fixes';
  errors: number;
  warnings: number;
  info: number;
  passedChecks: string[];
  issues: ValidationIssue[];
}

export interface ParsedIcsResult {
  meta: CalendarMeta;
  events: CalendarEvent[];
  validation: ValidationSummary;
  rawLines: string[];
  lineSeverityMap: Record<number, IssueSeverity>;
}

interface UnfoldedLine {
  text: string;
  startLine: number;
  endLine: number;
  wasFolded: boolean;
}

export function unescapeIcsText(value: string): string {
  let result = '';
  for (let i = 0; i < value.length; i++) {
    const ch = value[i];
    if (ch === '\\' && i + 1 < value.length) {
      const next = value[i + 1];
      if (next === 'n' || next === 'N') {
        result += '\n';
        i++;
        continue;
      }
      if (next === '\\' || next === ',' || next === ';') {
        result += next;
        i++;
        continue;
      }
    }
    result += ch;
  }
  return result;
}

function unfoldLines(raw: string): { lines: UnfoldedLine[]; rawLines: string[]; foldedCount: number } {
  const normalized = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const rawLines = normalized.split('\n');
  const lines: UnfoldedLine[] = [];
  let foldedCount = 0;

  for (let i = 0; i < rawLines.length; i++) {
    const current = rawLines[i];
    const lineNum = i + 1;

    if ((current.startsWith(' ') || current.startsWith('\t')) && lines.length > 0) {
      const prev = lines[lines.length - 1];
      prev.text += current.slice(1);
      prev.endLine = lineNum;
      prev.wasFolded = true;
      foldedCount++;
    } else {
      lines.push({
        text: current,
        startLine: lineNum,
        endLine: lineNum,
        wasFolded: false,
      });
    }
  }

  return { lines, rawLines, foldedCount };
}

function splitNameAndValue(line: string): { left: string; value: string } | null {
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ':' && !inQuotes) {
      return {
        left: line.slice(0, i),
        value: line.slice(i + 1),
      };
    }
  }
  return null;
}

function parseLeftSide(left: string): { name: string; params: Record<string, string>; valid: boolean } {
  const parts: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < left.length; i++) {
    const ch = left[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      current += ch;
    } else if (ch === ';' && !inQuotes) {
      parts.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  parts.push(current);

  const name = (parts[0] || '').trim().toUpperCase();
  const validName = /^[A-Z0-9-]+$/.test(name);
  const params: Record<string, string> = {};

  for (let i = 1; i < parts.length; i++) {
    const segment = parts[i];
    const eqIndex = segment.indexOf('=');
    if (eqIndex > 0) {
      const key = segment.slice(0, eqIndex).trim().toUpperCase();
      let val = segment.slice(eqIndex + 1).trim();
      if (val.startsWith('"') && val.endsWith('"') && val.length >= 2) {
        val = val.slice(1, -1);
      }
      params[key] = val;
    }
  }

  return { name, params, valid: validName && !inQuotes };
}

function isValidCalendarDate(year: number, month: number, day: number): boolean {
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const check = new Date(Date.UTC(year, month - 1, day));
  return (
    check.getUTCFullYear() === year &&
    check.getUTCMonth() === month - 1 &&
    check.getUTCDate() === day
  );
}

function parseIcsDate(value: string, params: Record<string, string>): ParsedDate {
  const trimmed = value.trim();
  const valueParam = (params['VALUE'] || '').toUpperCase();
  const tzid = params['TZID'] || null;

  const dateOnlyMatch = /^(\d{4})(\d{2})(\d{2})$/.exec(trimmed);
  if (dateOnlyMatch) {
    const year = Number(dateOnlyMatch[1]);
    const month = Number(dateOnlyMatch[2]);
    const day = Number(dateOnlyMatch[3]);
    if (!isValidCalendarDate(year, month, day)) {
      return {
        raw: trimmed,
        date: null,
        isAllDay: true,
        isUtc: false,
        tzid,
        valid: false,
        error: `Calendar date "${trimmed}" does not exist.`,
        formattedDate: trimmed,
        formattedTime: 'All day',
        formattedFull: trimmed,
        iso: '',
      };
    }

    const d = new Date(year, month - 1, day);
    const formattedDate = new Intl.DateTimeFormat(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(d);

    return {
      raw: trimmed,
      date: d,
      isAllDay: true,
      isUtc: false,
      tzid: null,
      valid: true,
      formattedDate,
      formattedTime: 'All day',
      formattedFull: `${formattedDate} (All day)`,
      iso: `${dateOnlyMatch[1]}-${dateOnlyMatch[2]}-${dateOnlyMatch[3]}`,
    };
  }

  const dateTimeMatch = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z)?$/i.exec(trimmed);
  if (dateTimeMatch) {
    const year = Number(dateTimeMatch[1]);
    const month = Number(dateTimeMatch[2]);
    const day = Number(dateTimeMatch[3]);
    const hour = Number(dateTimeMatch[4]);
    const minute = Number(dateTimeMatch[5]);
    const second = Number(dateTimeMatch[6]);
    const isUtc = Boolean(dateTimeMatch[7]);

    if (!isValidCalendarDate(year, month, day)) {
      return {
        raw: trimmed,
        date: null,
        isAllDay: valueParam === 'DATE',
        isUtc,
        tzid,
        valid: false,
        error: `Date component in "${trimmed}" is invalid.`,
        formattedDate: trimmed,
        formattedTime: 'Invalid',
        formattedFull: trimmed,
        iso: '',
      };
    }

    if (hour > 23 || minute > 59 || second > 60) {
      return {
        raw: trimmed,
        date: null,
        isAllDay: false,
        isUtc,
        tzid,
        valid: false,
        error: `Time component in "${trimmed}" is out of range (expected 00–23 / 00–59).`,
        formattedDate: trimmed,
        formattedTime: 'Invalid',
        formattedFull: trimmed,
        iso: '',
      };
    }

    const d = isUtc
      ? new Date(Date.UTC(year, month - 1, day, hour, minute, second))
      : new Date(year, month - 1, day, hour, minute, second);

    const pad = (n: number) => String(n).padStart(2, '0');
    const wallDate = new Date(year, month - 1, day, hour, minute, second);

    let formattedDate: string;
    let formattedTime: string;
    let tzSuffix = '';

    if (isUtc) {
      formattedDate = new Intl.DateTimeFormat(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
      }).format(d);
      formattedTime = `${new Intl.DateTimeFormat(undefined, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'UTC',
      }).format(d)} UTC`;
    } else {
      formattedDate = new Intl.DateTimeFormat(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(wallDate);
      formattedTime = new Intl.DateTimeFormat(undefined, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(wallDate);
      if (tzid) {
        tzSuffix = formatShortTz(tzid);
        if (tzSuffix) {
          formattedTime = `${formattedTime} ${tzSuffix}`;
        }
      }
    }

    const iso = isUtc
      ? `${dateTimeMatch[1]}-${dateTimeMatch[2]}-${dateTimeMatch[3]}T${pad(hour)}:${pad(minute)}:${pad(second)}Z`
      : `${dateTimeMatch[1]}-${dateTimeMatch[2]}-${dateTimeMatch[3]}T${pad(hour)}:${pad(minute)}:${pad(second)}${tzid ? ` [${tzid}]` : ''}`;

    return {
      raw: trimmed,
      date: d,
      isAllDay: false,
      isUtc,
      tzid,
      valid: true,
      formattedDate,
      formattedTime,
      formattedFull: `${formattedDate}, ${formattedTime}`,
      iso,
    };
  }

  return {
    raw: trimmed,
    date: null,
    isAllDay: valueParam === 'DATE',
    isUtc: false,
    tzid,
    valid: false,
    error: `Unrecognized date/time format "${trimmed}". Expected YYYYMMDD or YYYYMMDDTHHMMSS(Z).`,
    formattedDate: trimmed || 'Invalid date',
    formattedTime: '—',
    formattedFull: trimmed || 'Invalid date',
    iso: '',
  };
}

function formatShortTz(tzid: string): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tzid,
      timeZoneName: 'short',
    }).formatToParts(new Date());
    const tzPart = parts.find((p) => p.type === 'timeZoneName');
    return tzPart ? tzPart.value : tzid.split('/').pop()?.replace(/_/g, ' ') || tzid;
  } catch {
    return tzid.split('/').pop()?.replace(/_/g, ' ') || tzid;
  }
}

function parseIsoDurationToMs(duration: string): number | null {
  const match = /^([+-])?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/i.exec(
    duration.trim(),
  );
  if (!match) return null;
  const sign = match[1] === '-' ? -1 : 1;
  const weeks = Number(match[2] || 0);
  const days = Number(match[3] || 0);
  const hours = Number(match[4] || 0);
  const minutes = Number(match[5] || 0);
  const seconds = Number(match[6] || 0);
  const totalSeconds =
    weeks * 7 * 86400 + days * 86400 + hours * 3600 + minutes * 60 + seconds;
  return sign * totalSeconds * 1000;
}

function computeDurationLabel(start: ParsedDate | null, end: ParsedDate | null, durationRaw?: string): string {
  if (!start || !start.valid || !start.date) return '—';
  let diffMs: number | null = null;

  if (end && end.valid && end.date) {
    diffMs = end.date.getTime() - start.date.getTime();
  } else if (durationRaw) {
    diffMs = parseIsoDurationToMs(durationRaw);
  }

  if (diffMs === null) return '—';
  if (diffMs < 0) return 'Invalid (< 0)';
  if (diffMs === 0) return 'Instant';

  const totalMinutes = Math.round(diffMs / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const mins = totalMinutes % 60;

  if (start.isAllDay) {
    const dayCount = Math.max(1, Math.round(diffMs / 86400000));
    return dayCount === 1 ? '1 day' : `${dayCount} days`;
  }

  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (mins > 0) parts.push(`${mins}m`);
  return parts.join(' ') || '< 1m';
}

function formatOrganizer(prop?: ParsedProperty): string {
  if (!prop) return '';
  const cn = prop.params['CN'];
  const email = prop.value.replace(/^mailto:/i, '').trim();
  if (cn && email && cn.toLowerCase() !== email.toLowerCase()) {
    return `${cn} (${email})`;
  }
  return cn || email;
}

export function parseIcs(raw: string): ParsedIcsResult {
  const { lines, rawLines, foldedCount } = unfoldLines(raw);
  const issues: ValidationIssue[] = [];
  const passedChecks: string[] = [];

  let issueSeq = 0;
  const addIssue = (issue: Omit<ValidationIssue, 'id'>) => {
    issueSeq++;
    issues.push({ ...issue, id: `issue-${issueSeq}` });
  };

  const stack: Array<{ name: string; startLine: number }> = [];
  const componentCounts = {
    vevent: 0,
    vtodo: 0,
    vjournal: 0,
    valarm: 0,
    vtimezone: 0,
  };

  const meta: CalendarMeta = {
    prodid: '',
    version: '',
    calscale: '',
    method: '',
    calendarName: '',
    timezone: '',
    hasVCalendar: false,
    totalLines: rawLines.length,
    foldedLineCount: foldedCount,
    componentCounts,
  };

  let sawBeginVCalendar = false;
  let sawEndVCalendar = false;
  let currentEventProps: ParsedProperty[] | null = null;
  let currentEventStartLine = 0;
  let currentEventRawLines: string[] = [];

  const rawEvents: Array<{
    properties: ParsedProperty[];
    startLine: number;
    endLine: number;
    rawBlock: string;
  }> = [];

  for (const item of lines) {
    const trimmed = item.text.trim();
    if (!trimmed) continue;

    const split = splitNameAndValue(item.text);
    if (!split) {
      addIssue({
        severity: 'error',
        code: 'MALFORMED_LINE',
        message: `Malformed line missing ":" delimiter: "${trimmed.slice(0, 72)}${trimmed.length > 72 ? '…' : ''}"`,
        suggestion: 'Every RFC 5545 content line must follow NAME;PARAM=VAL:VALUE syntax (or begin with a space to fold the previous line).',
        line: item.startLine,
        endLine: item.endLine,
      });
      continue;
    }

    const { name, params, valid } = parseLeftSide(split.left);
    if (!valid) {
      addIssue({
        severity: 'error',
        code: 'INVALID_PROPERTY',
        message: `Invalid property name or unclosed quote on "${split.left.slice(0, 60)}"`,
        suggestion: 'Use alphanumeric characters and hyphens for property names and close all quoted parameter values.',
        line: item.startLine,
        endLine: item.endLine,
      });
      continue;
    }

    const value = split.value;

    if (name === 'BEGIN') {
      const comp = value.trim().toUpperCase();
      stack.push({ name: comp, startLine: item.startLine });

      if (comp === 'VCALENDAR') {
        sawBeginVCalendar = true;
        meta.hasVCalendar = true;
      } else if (comp === 'VEVENT') {
        componentCounts.vevent++;
        currentEventProps = [];
        currentEventStartLine = item.startLine;
        currentEventRawLines = rawLines.slice(item.startLine - 1, item.endLine);
      } else if (comp === 'VTODO') {
        componentCounts.vtodo++;
      } else if (comp === 'VJOURNAL') {
        componentCounts.vjournal++;
      } else if (comp === 'VALARM') {
        componentCounts.valarm++;
      } else if (comp === 'VTIMEZONE') {
        componentCounts.vtimezone++;
      }
      continue;
    }

    if (name === 'END') {
      const comp = value.trim().toUpperCase();
      const top = stack[stack.length - 1];

      if (!top) {
        addIssue({
          severity: 'error',
          code: 'UNMATCHED_END',
          message: `Unexpected END:${comp} with no matching BEGIN:${comp}.`,
          suggestion: `Remove this line or add BEGIN:${comp} before the component properties.`,
          line: item.startLine,
          endLine: item.endLine,
        });
      } else if (top.name !== comp) {
        addIssue({
          severity: 'error',
          code: 'MISMATCHED_END',
          message: `Expected END:${top.name} (opened at line ${top.startLine}), but found END:${comp}.`,
          suggestion: `Close ${top.name} with END:${top.name} before ending ${comp}.`,
          line: item.startLine,
          endLine: item.endLine,
        });
        const matchIdx = stack.map((s) => s.name).lastIndexOf(comp);
        if (matchIdx >= 0) {
          stack.splice(matchIdx, 1);
        }
      } else {
        stack.pop();
      }

      if (comp === 'VCALENDAR') {
        sawEndVCalendar = true;
      }

      if (comp === 'VEVENT' && currentEventProps) {
        const blockSlice = rawLines.slice(currentEventStartLine - 1, item.endLine);
        rawEvents.push({
          properties: currentEventProps,
          startLine: currentEventStartLine,
          endLine: item.endLine,
          rawBlock: blockSlice.join('\n'),
        });
        currentEventProps = null;
        currentEventRawLines = [];
      }
      continue;
    }

    const activeComponent = stack[stack.length - 1]?.name || 'ROOT';

    if (activeComponent === 'VCALENDAR') {
      if (name === 'PRODID') meta.prodid = unescapeIcsText(value.trim());
      if (name === 'VERSION') meta.version = value.trim();
      if (name === 'CALSCALE') meta.calscale = value.trim();
      if (name === 'METHOD') meta.method = value.trim();
      if (name === 'X-WR-CALNAME') meta.calendarName = unescapeIcsText(value.trim());
      if (name === 'X-WR-TIMEZONE') meta.timezone = value.trim();
    } else if (activeComponent === 'VEVENT' && currentEventProps) {
      currentEventProps.push({
        name,
        params,
        value,
        raw: item.text,
        line: item.startLine,
        endLine: item.endLine,
      });
      currentEventRawLines.push(...rawLines.slice(item.startLine - 1, item.endLine));
    }
  }

  if (currentEventProps) {
    const lastLine = rawLines.length;
    rawEvents.push({
      properties: currentEventProps,
      startLine: currentEventStartLine,
      endLine: lastLine,
      rawBlock: rawLines.slice(currentEventStartLine - 1, lastLine).join('\n'),
    });
  }

  for (const unclosed of stack) {
    addIssue({
      severity: 'error',
      code: 'UNCLOSED_BLOCK',
      message: `Unclosed BEGIN:${unclosed.name} block started at line ${unclosed.startLine}.`,
      suggestion: `Add END:${unclosed.name} after the last property in this block.`,
      line: unclosed.startLine,
    });
  }

  if (!sawBeginVCalendar) {
    addIssue({
      severity: 'error',
      code: 'MISSING_VCALENDAR',
      message: 'Missing BEGIN:VCALENDAR wrapper.',
      suggestion: 'Wrap your file in BEGIN:VCALENDAR at line 1 and END:VCALENDAR at the end.',
      line: 1,
    });
  } else if (!sawEndVCalendar) {
    addIssue({
      severity: 'error',
      code: 'MISSING_END_VCALENDAR',
      message: 'Missing END:VCALENDAR closing line.',
      suggestion: 'Append END:VCALENDAR on the final line of the file.',
      line: rawLines.length,
    });
  } else {
    passedChecks.push('Valid VCALENDAR container wrapper');
  }

  if (sawBeginVCalendar) {
    if (!meta.version) {
      addIssue({
        severity: 'warning',
        code: 'MISSING_VERSION',
        message: 'Missing VERSION property in VCALENDAR header.',
        suggestion: 'Add VERSION:2.0 inside BEGIN:VCALENDAR for RFC 5545 compatibility.',
        line: 1,
      });
    } else if (meta.version !== '2.0') {
      addIssue({
        severity: 'warning',
        code: 'LEGACY_VERSION',
        message: `Found VERSION:${meta.version} instead of VERSION:2.0.`,
        suggestion: 'Modern calendar clients expect iCalendar VERSION:2.0.',
        line: 1,
      });
    } else {
      passedChecks.push('iCalendar VERSION:2.0 declared');
    }

    if (!meta.prodid) {
      addIssue({
        severity: 'warning',
        code: 'MISSING_PRODID',
        message: 'Missing PRODID property in VCALENDAR header.',
        suggestion: 'Add a product identifier such as PRODID:-//YourOrg//Calendar//EN.',
        line: 1,
      });
    } else {
      passedChecks.push('PRODID header present');
    }
  }

  const uidSeenMap = new Map<string, { line: number; eventIndex: number }>();
  const events: CalendarEvent[] = rawEvents.map((rawEv, idx) => {
    const getProp = (propName: string) => rawEv.properties.find((p) => p.name === propName);

    const uidProp = getProp('UID');
    const summaryProp = getProp('SUMMARY');
    const descProp = getProp('DESCRIPTION');
    const locProp = getProp('LOCATION');
    const dtstartProp = getProp('DTSTART');
    const dtendProp = getProp('DTEND');
    const durationProp = getProp('DURATION');
    const statusProp = getProp('STATUS');
    const organizerProp = getProp('ORGANIZER');
    const rruleProp = getProp('RRULE');
    const categoriesProp = getProp('CATEGORIES');
    const urlProp = getProp('URL');
    const dtstampProp = getProp('DTSTAMP');

    const uid = uidProp ? unescapeIcsText(uidProp.value.trim()) : '';
    const summary = summaryProp ? unescapeIcsText(summaryProp.value.trim()) : '';
    const description = descProp ? unescapeIcsText(descProp.value) : '';
    const location = locProp ? unescapeIcsText(locProp.value.trim()) : '';

    const hasMissingDtstart = !dtstartProp || !dtstartProp.value.trim();
    const hasMissingUid = !uidProp || !uid;
    const hasMissingSummary = !summaryProp || !summary;

    const eventLabel = summary || `Event #${idx + 1}`;
    const eventIssuesBefore = issues.length;

    if (hasMissingDtstart) {
      addIssue({
        severity: 'error',
        code: 'MISSING_DTSTART',
        message: `Event "${eventLabel}" is missing required DTSTART.`,
        suggestion: 'Add DTSTART:YYYYMMDDTHHMMSSZ (or DTSTART;VALUE=DATE:YYYYMMDD for all-day events).',
        line: rawEv.startLine,
        endLine: rawEv.endLine,
        eventIndex: idx,
        eventSummary: eventLabel,
      });
    }

    if (hasMissingUid) {
      addIssue({
        severity: 'warning',
        code: 'MISSING_UID',
        message: `Event "${eventLabel}" is missing a UID identifier.`,
        suggestion: 'Add a globally unique UID (e.g., UID:event-001@example.com) so calendar apps prevent duplicates.',
        line: rawEv.startLine,
        endLine: rawEv.endLine,
        eventIndex: idx,
        eventSummary: eventLabel,
      });
    } else {
      const existing = uidSeenMap.get(uid);
      if (existing) {
        addIssue({
          severity: 'warning',
          code: 'DUPLICATE_UID',
          message: `Duplicate UID "${uid}" found on "${eventLabel}" (also used at line ${existing.line}).`,
          suggestion: 'Each VEVENT should have a distinct UID unless it represents a recurrence override.',
          line: uidProp?.line ?? rawEv.startLine,
          eventIndex: idx,
          eventSummary: eventLabel,
        });
      } else {
        uidSeenMap.set(uid, { line: uidProp?.line ?? rawEv.startLine, eventIndex: idx });
      }
    }

    if (hasMissingSummary) {
      addIssue({
        severity: 'warning',
        code: 'MISSING_SUMMARY',
        message: `Event at line ${rawEv.startLine} is missing a SUMMARY (title).`,
        suggestion: 'Add SUMMARY:Event Title so recipients know what the calendar entry is about.',
        line: rawEv.startLine,
        endLine: rawEv.endLine,
        eventIndex: idx,
        eventSummary: `Event #${idx + 1}`,
      });
    }

    if (!dtstampProp || !dtstampProp.value.trim()) {
      addIssue({
        severity: 'info',
        code: 'MISSING_DTSTAMP',
        message: `Event "${eventLabel}" omits DTSTAMP (recommended by RFC 5545).`,
        suggestion: 'Include DTSTAMP:YYYYMMDDTHHMMSSZ recording when the event was created.',
        line: rawEv.startLine,
        eventIndex: idx,
        eventSummary: eventLabel,
      });
    }

    const start = dtstartProp && dtstartProp.value.trim()
      ? parseIcsDate(dtstartProp.value, dtstartProp.params)
      : null;

    if (start && !start.valid) {
      addIssue({
        severity: 'error',
        code: 'INVALID_DTSTART',
        message: `Invalid DTSTART on "${eventLabel}": ${start.error}`,
        suggestion: 'Use valid calendar digits formatted as YYYYMMDD or YYYYMMDDTHHMMSSZ.',
        line: dtstartProp?.line ?? rawEv.startLine,
        endLine: dtstartProp?.endLine,
        eventIndex: idx,
        eventSummary: eventLabel,
      });
    }

    const end = dtendProp && dtendProp.value.trim()
      ? parseIcsDate(dtendProp.value, dtendProp.params)
      : null;

    if (end && !end.valid) {
      addIssue({
        severity: 'error',
        code: 'INVALID_DTEND',
        message: `Invalid DTEND on "${eventLabel}": ${end.error}`,
        suggestion: 'Use valid calendar digits matching DTSTART value type.',
        line: dtendProp?.line ?? rawEv.startLine,
        endLine: dtendProp?.endLine,
        eventIndex: idx,
        eventSummary: eventLabel,
      });
    }

    if (start?.valid && end?.valid && start.date && end.date && end.date.getTime() < start.date.getTime()) {
      addIssue({
        severity: 'error',
        code: 'END_BEFORE_START',
        message: `DTEND is earlier than DTSTART on "${eventLabel}".`,
        suggestion: 'Adjust DTEND so it occurs at or after DTSTART.',
        line: dtendProp?.line ?? rawEv.startLine,
        eventIndex: idx,
        eventSummary: eventLabel,
      });
    }

    const eventSlice = issues.slice(eventIssuesBefore);
    const errorCount = eventSlice.filter((i) => i.severity === 'error').length;
    const warningCount = eventSlice.filter((i) => i.severity === 'warning').length;

    return {
      index: idx,
      uid,
      summary,
      description,
      location,
      startRaw: dtstartProp?.value.trim() || '',
      endRaw: dtendProp?.value.trim() || '',
      start,
      end,
      durationLabel: computeDurationLabel(start, end, durationProp?.value),
      status: statusProp ? statusProp.value.trim().toUpperCase() : '',
      organizer: formatOrganizer(organizerProp),
      rrule: rruleProp ? rruleProp.value.trim() : '',
      categories: categoriesProp ? unescapeIcsText(categoriesProp.value.trim()) : '',
      url: urlProp ? urlProp.value.trim() : '',
      dtstampRaw: dtstampProp?.value.trim() || '',
      isAllDay: Boolean(start?.isAllDay),
      hasMissingDtstart,
      hasMissingUid,
      hasMissingSummary,
      issueCount: eventSlice.length,
      errorCount,
      warningCount,
      startLine: rawEv.startLine,
      endLine: rawEv.endLine,
      properties: rawEv.properties,
      rawBlock: rawEv.rawBlock,
    };
  });

  if (events.length === 0) {
    addIssue({
      severity: 'warning',
      code: 'NO_VEVENTS',
      message: 'No VEVENT entries were found in this file.',
      suggestion: 'Add at least one BEGIN:VEVENT ... END:VEVENT block to display calendar events.',
      line: 1,
    });
  } else {
    const missingStartCount = events.filter((e) => e.hasMissingDtstart).length;
    const missingUidCount = events.filter((e) => e.hasMissingUid).length;
    const missingSummaryCount = events.filter((e) => e.hasMissingSummary).length;

    if (missingStartCount === 0) passedChecks.push('All events include DTSTART');
    if (missingUidCount === 0) passedChecks.push('All events include UID');
    if (missingSummaryCount === 0) passedChecks.push('All events include SUMMARY');
  }

  if (foldedCount > 0) {
    addIssue({
      severity: 'info',
      code: 'LINE_FOLDING',
      message: `Unfolded ${foldedCount} RFC 5545 continuation ${foldedCount === 1 ? 'line' : 'lines'} cleanly.`,
      suggestion: 'No action needed. Original line numbers are preserved for inspection.',
    });
  }

  const malformedCount = issues.filter((i) => i.code === 'MALFORMED_LINE' || i.code === 'INVALID_PROPERTY').length;
  if (malformedCount === 0 && raw.trim().length > 0) {
    passedChecks.push('Zero malformed content lines');
  }

  const errors = issues.filter((i) => i.severity === 'error').length;
  const warnings = issues.filter((i) => i.severity === 'warning').length;
  const info = issues.filter((i) => i.severity === 'info').length;

  let penalty = 0;
  for (const issue of issues) {
    if (issue.code === 'MISSING_VCALENDAR' || issue.code === 'MISSING_END_VCALENDAR') {
      penalty += 18;
    } else if (issue.severity === 'error') {
      penalty += 12;
    } else if (issue.severity === 'warning') {
      penalty += 6;
    }
  }
  const score = Math.max(0, Math.min(100, 100 - penalty));

  let grade: ValidationSummary['grade'] = 'Excellent';
  if (score < 50) grade = 'Needs Fixes';
  else if (score < 75) grade = 'Fair';
  else if (score < 92) grade = 'Good';

  const lineSeverityMap: Record<number, IssueSeverity> = {};
  const rank: Record<IssueSeverity, number> = { error: 3, warning: 2, info: 1 };
  for (const issue of issues) {
    if (!issue.line) continue;
    const prev = lineSeverityMap[issue.line];
    if (!prev || rank[issue.severity] > rank[prev]) {
      lineSeverityMap[issue.line] = issue.severity;
    }
  }

  return {
    meta,
    events,
    validation: {
      score,
      grade,
      errors,
      warnings,
      info,
      passedChecks,
      issues,
    },
    rawLines,
    lineSeverityMap,
  };
}

function escapeCsvCell(value: string): string {
  const safeValue = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  const needsQuotes = /[",\r\n]/.test(safeValue);
  const escaped = safeValue.replace(/"/g, '""');
  return needsQuotes ? `"${escaped}"` : escaped;
}

export function eventsToCsv(events: CalendarEvent[], includeBom = true): string {
  const headers = [
    'Title (SUMMARY)',
    'Start (Formatted)',
    'Start (ISO)',
    'End (Formatted)',
    'End (ISO)',
    'All Day',
    'Duration',
    'Location',
    'Description',
    'UID',
    'Status',
    'Organizer',
    'Recurrence (RRULE)',
    'Categories',
    'URL',
  ];

  const rows = events.map((ev) => [
    ev.summary || '(Untitled Event)',
    ev.start?.formattedFull || ev.startRaw || '',
    ev.start?.iso || ev.startRaw || '',
    ev.end?.formattedFull || ev.endRaw || '',
    ev.end?.iso || ev.endRaw || '',
    ev.isAllDay ? 'Yes' : 'No',
    ev.durationLabel === '—' ? '' : ev.durationLabel,
    ev.location,
    ev.description,
    ev.uid,
    ev.status,
    ev.organizer,
    ev.rrule,
    ev.categories,
    ev.url,
  ]);

  const csvBody = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ].join('\r\n');

  return includeBom ? `\uFEFF${csvBody}` : csvBody;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
