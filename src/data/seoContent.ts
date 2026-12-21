export interface PlatformGuide {
  id: 'windows' | 'mac' | 'android' | 'iphone';
  label: string;
  defaultApp: string;
  steps: string[];
  tip: string;
}

export const PLATFORM_GUIDES: PlatformGuide[] = [
  {
    id: 'windows',
    label: 'Windows',
    defaultApp: 'Outlook / Calendar',
    steps: [
      'Download the .ics file to your PC and locate it in File Explorer.',
      'Double-click the file to open it directly in Microsoft Outlook (new or classic).',
      'Preview the event details and click Save & Close or Import to add it to a chosen calendar.',
      'If you only want to inspect the contents without importing, drop the file into this ICS viewer online instead.',
    ],
    tip: 'You can also import an .ics file in Outlook on the web via Add calendar → Upload from file.',
  },
  {
    id: 'mac',
    label: 'Mac',
    defaultApp: 'Apple Calendar',
    steps: [
      'Locate the .ics file in Finder or your Downloads folder.',
      'Double-click the file to launch Apple Calendar automatically.',
      'Choose which destination calendar should receive the event(s) and click OK.',
      'To preview multi-event schedules safely first, open the .ics file right here or press Spacebar in Finder for Quick Look.',
    ],
    tip: 'Hold Option and drag an .ics file onto a specific calendar in the Apple Calendar sidebar to assign it quickly.',
  },
  {
    id: 'android',
    label: 'Android',
    defaultApp: 'Google Calendar',
    steps: [
      'Tap the downloaded .ics file in your Files app or email attachment.',
      'When prompted, choose Google Calendar (or another installed calendar app) as the handler.',
      'Confirm the event title, date, and destination account, then tap Add to calendar.',
      'Note: For large multi-event .ics files, Google Calendar web desktop import is more reliable than mobile.',
    ],
    tip: 'If your phone refuses to open an .ics file, upload it to this page in Chrome on Android to read every event instantly.',
  },
  {
    id: 'iphone',
    label: 'iPhone',
    defaultApp: 'iOS Calendar',
    steps: [
      'Open the email or Files entry containing the .ics file in Mail or Safari.',
      'Tap the .ics attachment once to display the built-in event preview sheet.',
      'Tap Add All (for multiple events) or Add to Calendar to save it into your chosen iCloud or Google account.',
      'To inspect raw fields like UID or timezone before trusting an invite, paste or open the file in the tool above.',
    ],
    tip: 'Always check the organizer and destination calendar before tapping Add All on unfamiliar calendar invites.',
  },
];

export interface ComparisonRow {
  feature: string;
  ics: string;
  csv: string;
}

export const ICS_VS_CSV_ROWS: ComparisonRow[] = [
  {
    feature: 'Primary purpose',
    ics: 'Exchanging and subscribing to calendar events across apps',
    csv: 'Analyzing, editing, and archiving tabular data in spreadsheets',
  },
  {
    feature: 'Standard specification',
    ics: 'RFC 5545 (iCalendar) structured key-value blocks',
    csv: 'RFC 4180 plain rows and comma-separated columns',
  },
  {
    feature: 'Timezones & recurrence',
    ics: 'Native support for TZID, UTC (Z), and RRULE repeat rules',
    csv: 'Stored as plain text or formatted date strings',
  },
  {
    feature: 'Best viewer apps',
    ics: 'Apple Calendar, Outlook, Google Calendar, Thunderbird',
    csv: 'Microsoft Excel, Google Sheets, Apple Numbers, Airtable',
  },
  {
    feature: 'Human readability',
    ics: 'Verbose multi-line blocks with escaped punctuation',
    csv: 'Immediate row-and-column scan for large schedules',
  },
  {
    feature: 'Alarms & attendees',
    ics: 'Supports VALARM reminders, ORGANIZER, and ATTENDEE fields',
    csv: 'Flattened into simple optional columns',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Are my .ics calendar files uploaded to a server?',
    answer:
      'No. ICS Viewer Online parses, validates, filters, and converts your .ics file completely inside your browser using client-side JavaScript. Nothing is uploaded, stored, or transmitted to any server.',
  },
  {
    question: 'How do I open an ICS file without installing software?',
    answer:
      'Drag and drop your .ics file into the drop zone at the top of this page or paste the raw text. You can immediately read every event title, date, time, location, and description without adding it to your personal calendar.',
  },
  {
    question: 'What does the ICS validator check?',
    answer:
      'The validator checks VCALENDAR wrappers, VERSION and PRODID headers, unclosed BEGIN/END blocks, malformed property lines, missing DTSTART, UID, or SUMMARY fields on events, duplicate UIDs, invalid date formats, and inverted DTEND values earlier than DTSTART.',
  },
  {
    question: 'Can I convert an ICS file to Excel or Google Sheets?',
    answer:
      'Yes. Click Export CSV to download a UTF-8 RFC 4180 CSV file that opens cleanly in Microsoft Excel, Google Sheets, Apple Numbers, and Airtable. If you filter or search events first, you can export only the matching rows.',
  },
  {
    question: 'Does it support all-day events, timezones, and line folding?',
    answer:
      'Yes. The parser unfolds RFC 5545 folded lines while keeping exact original line numbers for error reporting, detects VALUE=DATE all-day events, handles UTC (Z) timestamps, and formats TZID timezones using your browser\'s Intl date engine.',
  },
  {
    question: 'Why did my calendar app fail to import an .ics file?',
    answer:
      'Most failed imports come from a missing UID or DTSTART, unescaped commas or line breaks, a missing END:VEVENT tag, or an invalid timestamp string. Load the file here and open the Validator tab to pinpoint the exact line number.',
  },
];
