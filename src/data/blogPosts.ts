export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  category: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'why-ics-file-wont-import',
    title: "Why Your .ICS File Won't Import (And How to Fix Every Common Error)",
    metaTitle: "Why Your .ICS File Won't Import & How to Fix It — ICS Viewer Online",
    excerpt:
      'Calendar apps often reject .ics files with vague messages like "Unable to import." Here are the six RFC 5545 mistakes that break imports and how to repair each line.',
    publishedAt: 'December 12, 2026',
    readTime: '6 min read',
    category: 'Troubleshooting',
    sections: [
      {
        heading: 'Why calendar apps give unhelpful import errors',
        paragraphs: [
          'When Google Calendar, Outlook, or Apple Calendar fails to import an .ics file, the error message rarely tells you which line broke. Because iCalendar (RFC 5545) is a strict plain-text format, even a single missing colon, unclosed block, or malformed timestamp can cause an entire schedule to be rejected silently.',
          'Before guessing, open the file in a plain-text inspector or drop it into the ICS Viewer Online validator. It checks every line locally in your browser and points directly to the line number causing trouble.',
        ],
      },
      {
        heading: '1. Missing BEGIN:VCALENDAR, END:VCALENDAR, or VERSION:2.0',
        paragraphs: [
          'Every valid .ics file must start with BEGIN:VCALENDAR, finish with END:VCALENDAR, and declare VERSION:2.0 plus a PRODID line. Exports from custom scripts or scraped web pages occasionally drop the closing END:VCALENDAR line or omit the version header.',
        ],
        code: `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Your Team//Schedule//EN\nBEGIN:VEVENT\n...\nEND:VEVENT\nEND:VCALENDAR`,
      },
      {
        heading: '2. Missing DTSTART or invalid date formatting',
        paragraphs: [
          'Every VEVENT requires a DTSTART property. Timed events must follow YYYYMMDDTHHMMSS (or end in Z for UTC), while all-day events must use VALUE=DATE with YYYYMMDD. Common mistakes include inserting hyphens (2027-01-15), omitting seconds, or accidentally writing an impossible calendar date like February 30.',
        ],
        bullets: [
          'Valid UTC timestamp: DTSTART:20270118T150000Z',
          'Valid timezone timestamp: DTSTART;TZID=America/New_York:20270118T100000',
          'Valid all-day date: DTSTART;VALUE=DATE:20270118',
        ],
      },
      {
        heading: '3. Missing or duplicate UID values',
        paragraphs: [
          'The UID uniquely identifies an event across calendar syncs. If a file omits UID, some clients refuse the import outright. If ten distinct events accidentally share the same UID, Google Calendar or Outlook will overwrite the previous nine events so only the last one appears.',
        ],
      },
      {
        heading: '4. Unescaped commas, semicolons, and raw line breaks',
        paragraphs: [
          'Long descriptions are the most common source of broken .ics files. Literal newlines inside a DESCRIPTION field break the key:value rule unless encoded as \\n. Likewise, commas and semicolons inside text values should be escaped as \\, and \\; so parsers do not confuse them with parameter separators.',
        ],
      },
      {
        heading: '5. DTEND placed earlier than DTSTART',
        paragraphs: [
          'When generating calendar invites across timezones, it is surprisingly easy to output an end time that occurs before the start time. Almost all calendar clients reject negative-duration events. Check your timezone offsets and verify the validator reports zero END_BEFORE_START errors before redistributing the file.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-convert-ics-to-csv-excel',
    title: 'How to Convert an .ICS Calendar File to CSV for Excel and Google Sheets',
    metaTitle: 'How to Convert ICS to CSV for Excel & Google Sheets — ICS Viewer Online',
    excerpt:
      'Turn verbose iCalendar blocks into a clean spreadsheet you can sort, filter, chart, and share with your team—without uploading private schedules to a server.',
    publishedAt: 'December 5, 2026',
    readTime: '5 min read',
    category: 'Workflows',
    sections: [
      {
        heading: 'Why teams convert calendars into spreadsheets',
        paragraphs: [
          'Calendar apps are built for viewing a week or month at a glance, not for auditing a full year of meetings, event venues, or project milestones. Exporting an .ics file to CSV lets you filter rows, calculate total meeting hours, reconcile conference schedules, or share a clean table with people who do not use your calendar app.',
        ],
      },
      {
        heading: 'Step-by-step: convert .ics to CSV in your browser',
        paragraphs: [
          'With ICS Viewer Online, the conversion runs entirely on your device using client-side JavaScript so confidential meetings never touch an external server.',
        ],
        bullets: [
          'Drop your .ics file into the home page workspace (or choose Paste text to paste raw calendar data).',
          'Use the search bar and filter tabs (All, Upcoming, Past, All-day, Issues) if you only want to export a subset of events.',
          'Click Export CSV to download a UTF-8 file formatted to RFC 4180 standards.',
          'Open the downloaded .csv directly in Microsoft Excel, Apple Numbers, or Google Sheets via File → Import.',
        ],
      },
      {
        heading: 'Keeping accents, emojis, and commas intact in Excel',
        paragraphs: [
          'Microsoft Excel sometimes garbles accented characters (such as café or Zürich) when opening plain UTF-8 CSV files. To prevent that, our exporter includes a UTF-8 Byte Order Mark (BOM) automatically so international names, locations, and descriptions open cleanly on both Windows and macOS.',
          'For safety, cells that begin with formula trigger characters (=, +, -, @) are also neutralized before download so untrusted event descriptions cannot execute unintended spreadsheet formulas when opened.',
        ],
      },
      {
        heading: 'What columns are included in the exported file?',
        paragraphs: [
          'Each row represents one VEVENT and captures Title (SUMMARY), formatted and ISO Start/End timestamps, All-Day flag, Duration, Location, unescaped Description, UID, Status, Organizer, Recurrence rule (RRULE), Categories, and Event URL.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-rfc-5545-timezones',
    title: 'Understanding ICS Timezones: UTC (Z), TZID, and Floating Dates Explained',
    metaTitle: 'ICS Timezones Explained: UTC, TZID & Floating Dates — ICS Viewer Online',
    excerpt:
      'Why does a meeting occasionally shift by an hour across Daylight Saving transitions? Learn the three ways RFC 5545 encodes dates and when to use each.',
    publishedAt: 'November 24, 2026',
    readTime: '7 min read',
    category: 'Specification',
    sections: [
      {
        heading: 'Three ways an .ics file stores time',
        paragraphs: [
          'Dates inside iCalendar files look similar at first glance, yet a single trailing letter or parameter completely changes how Outlook, Google Calendar, and Apple Calendar interpret the moment an event begins.',
        ],
        bullets: [
          'UTC timestamps (ending in Z): Represent one exact instant worldwide, ideal for webinars, flights, and one-off calls.',
          'TZID timestamps (e.g., TZID=America/New_York): Tie an event to a specific region and its Daylight Saving rules, ideal for recurring meetings.',
          'Floating local times (no Z and no TZID): Always mean that wall-clock hour wherever the viewer happens to be, ideal for reminders like "Take medication at 8:00 AM."',
        ],
      },
      {
        heading: 'Why recurring meetings should never use raw UTC',
        paragraphs: [
          'Suppose a New York team schedules a weekly standup at 10:00 AM Eastern Time. If the invite stores 15:00Z (UTC) without a TZID, everything looks right in January. Once Daylight Saving Time begins in March, 15:00Z suddenly becomes 11:00 AM local time—silently moving everyone’s meeting by an hour.',
          'By attaching TZID=America/New_York, the calendar engine keeps the wall-clock time anchored at 10:00 AM year-round and automatically shifts participants in other regions during DST crossover weeks.',
        ],
        code: `DTSTART;TZID=America/New_York:20270105T100000\nDTEND;TZID=America/New_York:20270105T103000\nRRULE:FREQ=WEEKLY;BYDAY=TU,TH`,
      },
      {
        heading: 'All-day events and the exclusive DTEND rule',
        paragraphs: [
          'A subtle RFC 5545 rule surprises almost every developer: for all-day events using VALUE=DATE, the DTEND date is non-inclusive. A one-day holiday on January 1 has DTSTART;VALUE=DATE:20270101 and DTEND;VALUE=DATE:20270102. Setting both to January 1 can cause certain calendar clients to hide or miscalculate the duration.',
        ],
      },
    ],
  },
  {
    slug: 'are-ics-calendar-invites-safe',
    title: 'How to Inspect Suspicious Calendar Invites Before Adding Them to Your Calendar',
    metaTitle: 'How to Inspect Suspicious .ICS Calendar Invites Safely — ICS Viewer Online',
    excerpt:
      'Calendar spam and phishing invites hide malicious links inside event descriptions. Here is how to inspect an unknown .ics file safely without importing it.',
    publishedAt: 'November 14, 2026',
    readTime: '4 min read',
    category: 'Security & Privacy',
    sections: [
      {
        heading: 'Why you should preview unknown .ics attachments first',
        paragraphs: [
          'When you double-click an .ics attachment or tap "Add All" on a phone, the event lands directly on your calendar—along with its organizer email, reminders, and links. Attackers increasingly send fake invoice alerts, package notices, or password-reset prompts disguised as calendar invitations because they bypass habits people use for normal email.',
        ],
      },
      {
        heading: 'Red flags to check in an invite viewer',
        paragraphs: [
          'Before accepting or importing an unexpected .ics file, drop it into a local-only viewer so you can read every field safely without triggering calendar notifications or contacting remote servers.',
        ],
        bullets: [
          'Mismatched ORGANIZER address: Check whether the display name (CN) matches the real mailto: domain underneath.',
          'Urgent financial language in SUMMARY or DESCRIPTION: Unexpected renewals, wire confirmations, or "account suspended" notices are rarely legitimate calendar invites.',
          'Shortened or unfamiliar URLs: Expand the event details to inspect the raw URL field and links inside the description before clicking.',
          'Suspicious repeating rules (RRULE): Spam invites often schedule daily alerts to keep phishing links visible on your lock screen.',
        ],
      },
      {
        heading: 'Inspecting without notifying the sender',
        paragraphs: [
          'Declining a spam invite inside some calendar apps can send a reply confirming that your email address is active. Opening the raw .ics file locally in your browser lets you verify the organizer, read the description, and delete the email safely with zero response sent back to the sender.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
