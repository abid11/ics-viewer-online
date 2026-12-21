export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: string;
  table?: BlogTable;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription?: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  category: string;
  relatedSlugs?: string[];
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
  {
    slug: 'ics-vs-csv-which-format-to-use',
    title: 'ICS vs CSV: Which Format Should You Use for Calendar Data?',
    metaTitle: 'ICS vs CSV: Which Format for Calendar Data? — ICS Viewer Online',
    metaDescription:
      'Compare ICS and CSV side by side for structure, timezones, recurrence rules, attendees, reminders, spreadsheet editing, and importing into calendar apps.',
    excerpt:
      'Compare iCalendar (.ics) and spreadsheet (.csv) files across structure, timezones, recurrence, attendees, editing, and importing so you pick the right format.',
    publishedAt: 'December 20, 2026',
    readTime: '7 min read',
    category: 'Workflows',
    relatedSlugs: [
      'how-to-convert-ics-to-csv-excel',
      'import-ics-google-outlook-apple-calendar',
    ],
    sections: [
      {
        heading: 'Two formats built for very different jobs',
        paragraphs: [
          'If you manage team schedules, event logistics, or exported agendas, you will constantly run into both .ics and .csv files. They can store the same list of meetings, yet they organize information around completely different goals. An .ics file follows the RFC 5545 iCalendar specification so calendar apps can sync events reliably. A .csv file follows RFC 4180 plain rows and columns so spreadsheets can sort, filter, and calculate values quickly.',
          'Whenever you receive a calendar file and want to see its contents before deciding how to use it, drop it into [[/|ICS Viewer Online]]. You can inspect every field privately in your browser and export a clean spreadsheet copy whenever tabular analysis makes more sense.',
        ],
      },
      {
        heading: 'Side-by-side comparison: ICS vs CSV',
        paragraphs: [
          'The table below summarizes how the two formats handle the features that matter most in day-to-day scheduling and reporting.',
        ],
        table: {
          headers: ['Feature', 'ICS (.ics / iCalendar)', 'CSV (.csv / Spreadsheet)'],
          rows: [
            [
              'File structure',
              'Nested BEGIN/END key-value blocks (VCALENDAR, VEVENT, VALARM)',
              'Flat rows and comma-separated columns with a header row',
            ],
            [
              'Timezones',
              'Native UTC (Z), TZID parameters, and VTIMEZONE definitions',
              'Plain text strings unless converted manually to UTC or local time',
            ],
            [
              'Recurring events',
              'Native RRULE, EXDATE, RDATE, and RECURRENCE-ID overrides',
              'Cannot natively express repeating patterns without extra columns',
            ],
            [
              'Attendees & RSVP',
              'Built-in ORGANIZER, ATTENDEE, PARTSTAT, and METHOD fields',
              'Requires flattening multiple recipients into text cells',
            ],
            [
              'Reminders / alarms',
              'Supports VALARM blocks with relative or exact triggers',
              'No standard reminder format; stored only as descriptive text',
            ],
            [
              'Spreadsheet editing',
              'Slow and error-prone in text editors; poor for bulk edits',
              'Fast sorting, filtering, formulas, and bulk cleanup in Excel or Sheets',
            ],
            [
              'Calendar importing',
              'Accepted directly by Google, Outlook, Apple, and Thunderbird',
              'Supported mainly by Google Calendar with strict header naming',
            ],
          ],
        },
      },
      {
        heading: 'Structure and human readability',
        paragraphs: [
          'An .ics file is designed for machines first. Long descriptions wrap at 75 octets using line folding, commas and semicolons must be escaped with backslashes, and every event carries metadata such as UID, DTSTAMP, and SEQUENCE. That rigidity prevents ambiguity when two calendar servers exchange updates, though it makes skimming a 200-event file in a text editor tiring.',
          'By contrast, CSV strips away block wrappers and stores one event per row. You can scan 200 meetings in seconds, spot missing locations, check speaker assignments, or send an agenda to someone who never touches calendar software.',
        ],
      },
      {
        heading: 'Timezones, recurrence, and rich invite metadata',
        paragraphs: [
          'Rich scheduling behavior is where .ics pulls far ahead. If an event repeats every second Tuesday while excluding company holidays, or if a meeting spans Daylight Saving transitions between London and Chicago, iCalendar stores the exact rule in a compact RRULE and TZID pair. For a deeper look at how repeating series behave, read our guide to [[/blog/recurring-events-ics-rrule-explained|recurring events in ICS files]].',
          'CSV has no universal schema for attendees, response statuses, or popup reminders. While you can add custom columns like "Organizer" or "Reminder Minutes," calendar apps will not interpret them consistently on import.',
        ],
      },
      {
        heading: 'Editing in spreadsheets and importing back into calendars',
        paragraphs: [
          'Suppose a conference coordinator needs to update room numbers for 60 sessions. Doing that by editing individual VEVENT blocks in a raw .ics file risks breaking line endings or omitting a colon. Doing it in Excel or Google Sheets takes a minute.',
          'When it is time to publish those events to calendars, however, .ics remains the safest delivery format. Apple Calendar does not import CSV files natively, and Outlook desktop requires careful column mapping. Google Calendar accepts CSV imports only if the headers exactly match names like Subject, Start Date, and Start Time, and even then it cannot import recurring rules or attendees. For platform-specific instructions, check [[/blog/import-ics-google-outlook-apple-calendar|how to import an ICS file into Google, Outlook, and Apple Calendar]].',
        ],
      },
      {
        heading: 'When should you convert ICS to CSV?',
        paragraphs: [
          'Convert from .ics to .csv whenever your goal is analysis, auditing, or collaboration rather than live calendar syncing. Keep the original .ics file as the source of truth if you still need to import or share invites with reminders and recurrence intact.',
        ],
        bullets: [
          'Choose ICS when sending invites, publishing event feeds, preserving TZID/RRULE rules, or importing across Apple, Google, and Outlook.',
          'Choose CSV when auditing total meeting hours, verifying event rosters, building pivot tables, printing agendas, or migrating simple one-off events.',
        ],
      },
      {
        heading: 'Quick FAQ: ICS vs CSV',
        paragraphs: [
          'Can converting ICS to CSV lose data? Flattening an .ics file into rows keeps core fields like title, start, end, location, description, UID, organizer, and RRULE text, while nested blocks like multiple VALARM reminders or full VTIMEZONE tables are best kept in the original .ics file.',
          'Ready to make the switch? Follow our step-by-step walkthrough in [[/blog/how-to-convert-ics-to-csv-excel|how to convert an .ICS calendar file to CSV for Excel and Google Sheets]], or browse [[/blog|all calendar guides on our blog]].',
        ],
      },
    ],
  },
  {
    slug: 'how-calendar-invites-work-ics',
    title: 'How Calendar Invites Work: What Happens When You Accept an .ICS Invite',
    metaTitle: 'How Calendar Invites Work Behind an .ICS File — ICS Viewer Online',
    metaDescription:
      'Learn how METHOD, REQUEST, CANCEL, REPLY, ORGANIZER, ATTENDEE, UID, and SEQUENCE power calendar invitations, RSVPs, reschedules, and cancellations.',
    excerpt:
      'Under the hood, every meeting invite is an iCalendar message. Learn how METHOD, UID, SEQUENCE, and RSVP replies coordinate updates across email clients.',
    publishedAt: 'December 19, 2026',
    readTime: '7 min read',
    category: 'Specification',
    relatedSlugs: ['are-ics-calendar-invites-safe', 'recurring-events-ics-rrule-explained'],
    sections: [
      {
        heading: 'A calendar invite is more than a plain event attachment',
        paragraphs: [
          'When someone sends a meeting invite from Outlook, Google Calendar, or Apple Calendar, the email usually carries a small .ics payload. Unlike a static schedule export you might save from a website, an invitation participates in a lightweight messaging protocol defined by iTIP (RFC 5546) on top of iCalendar (RFC 5545).',
          'That protocol explains why accepting an invite adds it to your calendar automatically, why a rescheduled meeting updates the existing block instead of creating a duplicate, and how a cancellation clears it away. If you ever want to peek at those hidden headers before clicking Accept, drop the attachment into [[/|ICS Viewer Online]] to read everything locally.',
        ],
      },
      {
        heading: 'The METHOD property: defining the intent of the message',
        paragraphs: [
          'At the top of the VCALENDAR container, the METHOD property tells your calendar client what kind of action the file represents. Without METHOD, apps treat the file as a passive event copy to import once. With METHOD set, clients activate invite buttons such as Accept, Maybe, and Decline.',
        ],
        bullets: [
          'METHOD:PUBLISH — A one-way announcement or public calendar feed. No RSVP is expected.',
          'METHOD:REQUEST — A formal meeting invitation or an update to an existing meeting sent by the organizer.',
          'METHOD:REPLY — An attendee response sent back to the organizer with their RSVP status.',
          'METHOD:CANCEL — A notice telling attendees to mark the matching event cancelled or remove it from their calendars.',
        ],
      },
      {
        heading: 'ORGANIZER, ATTENDEE, and RSVP status (PARTSTAT)',
        paragraphs: [
          'Every interactive invite distinguishes between the host who owns the event and the guests invited to attend. The ORGANIZER property names the sender, usually pairing a display name (CN) with a mailto: address. Each guest appears on their own ATTENDEE line containing their role, whether a response is requested (RSVP=TRUE), and their current participation status (PARTSTAT).',
        ],
        code: `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Example Corp//Calendar//EN\nMETHOD:REQUEST\nBEGIN:VEVENT\nUID:q1-planning-4821@example.com\nSEQUENCE:0\nDTSTAMP:20261218T160000Z\nDTSTART:20270112T150000Z\nDTEND:20270112T160000Z\nSUMMARY:Q1 Planning Session\nORGANIZER;CN=Jordan Lee:mailto:jordan@example.com\nATTENDEE;CN=Sam Rivera;RSVP=TRUE;PARTSTAT=NEEDS-ACTION:mailto:sam@example.com\nEND:VEVENT\nEND:VCALENDAR`,
      },
      {
        heading: 'What happens the moment you click Accept',
        paragraphs: [
          'Clicking Accept triggers two separate actions inside your calendar app. First, it writes the VEVENT into your chosen calendar database using the UID as its permanent identity. Second, if the invite specifies METHOD:REQUEST and RSVP=TRUE, your app generates a small METHOD:REPLY .ics message referencing the exact same UID, flips your PARTSTAT to ACCEPTED (or TENTATIVE or DECLINED), and emails it silently back to the ORGANIZER address.',
          'Because replying contacts the organizer automatically, you should be cautious with unexpected invitations from strangers. Our guide on [[/blog/are-ics-calendar-invites-safe|inspecting suspicious calendar invites]] covers how to check sender domains and phishing links without triggering a reply.',
        ],
      },
      {
        heading: 'How UID and SEQUENCE keep updates and cancellations in sync',
        paragraphs: [
          'Two tiny properties prevent total chaos when a meeting moves three times before Friday. UID stays identical for the entire lifetime of the meeting, acting as the lookup key inside every attendee’s calendar. SEQUENCE is a counter that starts at 0 and increases whenever the organizer makes a significant change such as moving the time or changing the location.',
          'When an updated METHOD:REQUEST arrives with the same UID and SEQUENCE:1, your calendar client replaces the SEQUENCE:0 version rather than adding a second block. Likewise, if a stale SEQUENCE:0 email arrives late, compliant apps ignore it because they already hold a newer revision. If the organizer sends METHOD:CANCEL with SEQUENCE:2 and STATUS:CANCELLED, your app knows to cancel that exact event while leaving unrelated meetings untouched.',
        ],
      },
      {
        heading: 'Why invites sometimes create duplicates or fail to update',
        paragraphs: [
          'Most messy invite threads come from custom booking scripts or forwarded emails that bend one of those rules:',
        ],
        bullets: [
          'Regenerated UID on resend: If a booking system generates a brand-new UID when you reschedule, calendars keep both the old and new time slots.',
          'Forgotten SEQUENCE bump: Sending a new time while leaving SEQUENCE at 0 causes Outlook and Apple Calendar to treat the update as a duplicate or ignore the time change.',
          'Forwarded invites: Forwarding an invite email directly can change email headers without updating the underlying ORGANIZER or ATTENDEE list, leading to replies going to the wrong person.',
        ],
      },
      {
        heading: 'Wrapping up',
        paragraphs: [
          'Understanding METHOD, UID, SEQUENCE, and PARTSTAT turns calendar invites from a black box into predictable plain text. If an invite shows the wrong hour after accepting, continue with [[/blog/ics-timezone-issues-wrong-time-fix|troubleshooting ICS timezone issues]], or explore [[/blog|all articles on our blog]] to learn more about how iCalendar files behave across platforms.',
        ],
      },
    ],
  },
  {
    slug: 'ics-timezone-issues-wrong-time-fix',
    title: 'ICS Timezone Issues: Why Events Show the Wrong Time (and How to Fix Them)',
    metaTitle: 'Fix ICS Timezone Issues & Wrong Event Times — ICS Viewer Online',
    metaDescription:
      'Troubleshoot .ics events appearing at the wrong hour. Practical step-by-step fixes for floating time, UTC Z suffix, missing TZID/VTIMEZONE blocks, DST shifts, and device settings.',
    excerpt:
      'Events jumping forward or back by hours after import? Follow this practical diagnosis checklist covering UTC, floating times, missing VTIMEZONE blocks, and DST.',
    publishedAt: 'December 18, 2026',
    readTime: '8 min read',
    category: 'Troubleshooting',
    relatedSlugs: ['understanding-rfc-5545-timezones', 'fix-broken-ics-file-guide'],
    sections: [
      {
        heading: 'Start with a quick diagnosis before editing anything',
        paragraphs: [
          'Few scheduling bugs are more frustrating than importing a webinar or flight itinerary and realizing every event landed five hours off—or shifted by an hour right after Daylight Saving Time. The good news is that almost every wrong-time bug comes from one of six predictable patterns inside DTSTART and DTEND.',
          'If you are brand new to how RFC 5545 represents time, our conceptual explainer on [[/blog/understanding-rfc-5545-timezones|UTC (Z), TZID, and floating dates]] gives the background. Here, we will focus strictly on diagnosing and fixing a broken schedule step by step. Begin by opening your file in [[/|ICS Viewer Online]] so you can inspect the exact raw DTSTART lines without adding bad times to your calendar.',
        ],
      },
      {
        heading: 'Step 1: Check whether your timestamp is floating, UTC, or TZID',
        paragraphs: [
          'Expand a misbehaving event and look closely at the raw DTSTART property. The ending character and parameters tell you immediately what went wrong:',
        ],
        bullets: [
          'DTSTART:20270310T140000 (no Z, no TZID) — Floating local time. It will always display as 2:00 PM regardless of where the attendee lives.',
          'DTSTART:20270310T140000Z (trailing Z) — UTC time. Your calendar converts 14:00 UTC into your device’s local offset.',
          'DTSTART;TZID=America/Chicago:20270310T140000 — Zoned local time. Your calendar uses the rules for Chicago and converts to your local timezone.',
        ],
      },
      {
        heading: 'Issue A: Accidental trailing Z suffix shifts local events',
        paragraphs: [
          'This is the single most common bug in hand-built or exported .ics files. A developer or event host means "2:00 PM in New York" (EST, UTC-5), writes DTSTART:20270120T140000Z by mistake, and suddenly New York attendees see the event at 9:00 AM while London attendees see it at 2:00 PM.',
          'How to fix: Confirm whether the digits represent UTC or local wall-clock time. If they represent local time in a known city, remove the trailing Z and attach the correct IANA TZID (for example, DTSTART;TZID=America/New_York:20270120T140000). If you prefer UTC, convert the hour yourself before keeping the Z (14:00 EST becomes 19:00Z).',
        ],
      },
      {
        heading: 'Issue B: Floating time confuses remote attendees',
        paragraphs: [
          'When an invite omits both Z and TZID, a meeting set for 9:00 AM appears at 9:00 AM in Los Angeles, 9:00 AM in Toronto, and 9:00 AM in Berlin. That works well for personal habit reminders, but breaks any call spanning multiple cities.',
          'How to fix: Add an explicit TZID matching the organizer’s city or convert the timestamp to UTC with a trailing Z.',
        ],
      },
      {
        heading: 'Issue C: Missing VTIMEZONE block or non-standard TZID names',
        paragraphs: [
          'While modern Google Calendar and Apple Calendar recognize standard IANA names like Europe/London or Asia/Tokyo automatically, classic Outlook and stricter RFC 5545 parsers expect a matching BEGIN:VTIMEZONE ... END:VTIMEZONE block whenever TZID is referenced. Files using legacy Windows names such as "Eastern Standard Time" or typos like "America/NYC" can silently fall back to UTC or floating time.',
        ],
        code: `BEGIN:VTIMEZONE\nTZID:America/New_York\nBEGIN:STANDARD\nDTSTART:19701101T020000\nRRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU\nTZOFFSETFROM:-0400\nTZOFFSETTO:-0500\nTZNAME:EST\nEND:STANDARD\nBEGIN:DAYLIGHT\nDTSTART:19700308T020000\nRRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU\nTZOFFSETFROM:-0500\nTZOFFSETTO:-0400\nTZNAME:EDT\nEND:DAYLIGHT\nEND:VTIMEZONE`,
      },
      {
        heading: 'Issue D: One-hour Daylight Saving Time (DST) drift',
        paragraphs: [
          'If a weekly meeting looks perfect in winter and suddenly drifts by an hour in spring or autumn, check two culprits. First, recurring meetings stored in UTC (Z) do not adjust for regional DST transitions. Second, a VTIMEZONE block copied from an older system may list outdated DST rules for countries that changed their clock policies.',
          'How to fix: Always pair repeating meetings with a current IANA TZID and matching VTIMEZONE rules rather than a fixed UTC offset. If only a single meeting date sits inside a DST crossover week, double-check the offset on that specific date.',
        ],
      },
      {
        heading: 'Issue E: Device, browser, or calendar account timezone mismatch',
        paragraphs: [
          'Sometimes the .ics file is completely valid and your own app is displaying the shift. Travel, VPN usage, or a newly created Google Calendar account can leave your secondary calendar pinned to a different timezone than your laptop.',
        ],
        bullets: [
          'Google Calendar: Open Settings → Time zone, and also check the individual calendar’s Settings and sharing panel.',
          'Outlook: Check Settings → Calendar → View → Time zones to confirm the display timezone matches your current region.',
          'Apple Calendar: On macOS check Settings → Advanced → Turn on time zone support; on iPhone check Settings → Apps → Calendar → Time Zone Override.',
        ],
      },
      {
        heading: 'Verify your fix before re-importing',
        paragraphs: [
          'Before overwriting events in your live calendar, run the edited file back through the validator to make sure you did not introduce syntax errors while editing DTSTART, DTEND, or VTIMEZONE lines. If you run into malformed tags or broken folding during edits, follow our [[/blog/fix-broken-ics-file-guide|step-by-step ICS repair guide]]. And once the times check out, you can import cleanly using [[/blog/import-ics-google-outlook-apple-calendar|our import guide for Google, Outlook, and Apple Calendar]] or browse [[/blog|all articles on the blog]].',
        ],
      },
    ],
  },
  {
    slug: 'recurring-events-ics-rrule-explained',
    title: 'Recurring Events in ICS Files: RRULE, EXDATE and Exceptions Explained',
    metaTitle: 'Recurring Events in ICS: RRULE, EXDATE & Exceptions — ICS Viewer Online',
    metaDescription:
      'Master RFC 5545 recurring events. Clear examples of RRULE (FREQ, INTERVAL, COUNT, UNTIL, BYDAY), EXDATE cancellations, RDATE additions, and RECURRENCE-ID overrides.',
    excerpt:
      'Learn how repeating meetings, skipped holidays, extra sessions, and single-date reschedules are encoded inside .ics files using RRULE, EXDATE, RDATE, and RECURRENCE-ID.',
    publishedAt: 'December 17, 2026',
    readTime: '8 min read',
    category: 'Specification',
    relatedSlugs: ['ics-timezone-issues-wrong-time-fix', 'how-calendar-invites-work-ics'],
    sections: [
      {
        heading: 'Why calendars store one rule instead of hundreds of events',
        paragraphs: [
          'A weekly team standup that runs for five years would take 260 separate VEVENT blocks if every date were written out individually. Instead, RFC 5545 lets you define the first occurrence with DTSTART and describe the repeating pattern using a compact property called RRULE.',
          'When you open a recurring schedule in [[/|ICS Viewer Online]], expanding any event row displays its raw RRULE string and source lines locally in your browser so you can confirm the exact pattern before importing it.',
        ],
      },
      {
        heading: 'Anatomy of an RRULE: FREQ, INTERVAL, COUNT, UNTIL, and BYDAY',
        paragraphs: [
          'An RRULE consists of semicolon-separated key=value pairs. Only FREQ is strictly required; the rest narrow how often the series repeats and when it stops.',
        ],
        bullets: [
          'FREQ — The base cycle: DAILY, WEEKLY, MONTHLY, or YEARLY.',
          'INTERVAL — Step size between cycles. INTERVAL=2 with FREQ=WEEKLY means every other week.',
          'COUNT — Total number of occurrences to generate (including DTSTART).',
          'UNTIL — End date/time boundary after which no more occurrences are generated. Never combine COUNT and UNTIL in the same rule.',
          'BYDAY — Days of the week (MO, TU, WE, TH, FR, SA, SU), optionally prefixed with a position like 1MO (first Monday) or -1FR (last Friday of the month).',
        ],
        code: `# Every Tuesday and Thursday for 12 meetings\nRRULE:FREQ=WEEKLY;BYDAY=TU,TH;COUNT=12\n\n# Biweekly sprint review on Fridays until June 30, 2027\nRRULE:FREQ=WEEKLY;INTERVAL=2;BYDAY=FR;UNTIL=20270630T235959Z\n\n# Monthly board check-in on the first Monday\nRRULE:FREQ=MONTHLY;BYDAY=1MO`,
      },
      {
        heading: 'Skipping holidays and cancelled dates with EXDATE',
        paragraphs: [
          'Real schedules rarely run uninterrupted. Rather than splitting one repeating series into two separate events when a holiday lands on Tuesday, use EXDATE to subtract specific occurrences from the rule. Multiple excluded dates can be listed on one line (comma-separated) or across several EXDATE properties.',
          'Crucially, each EXDATE must match the exact type and timezone of DTSTART. If DTSTART uses TZID=America/New_York and starts at 10:00:00, an EXDATE in VALUE=DATE format or at the wrong hour will fail to cancel that occurrence in most clients.',
        ],
        code: `DTSTART;TZID=America/New_York:20270105T100000\nRRULE:FREQ=WEEKLY;BYDAY=TU\nEXDATE;TZID=America/New_York:20270119T100000,20270216T100000`,
      },
      {
        heading: 'Adding one-off extra dates with RDATE',
        paragraphs: [
          'RDATE is the opposite of EXDATE: it adds extra occurrences that do not fit the regular pattern. For example, if a training class meets every Monday, you can add a bonus Wednesday workshop to the same series using RDATE instead of creating an unrelated event.',
        ],
        code: `RDATE;TZID=America/New_York:20270127T100000`,
      },
      {
        heading: 'Rescheduling a single occurrence using RECURRENCE-ID',
        paragraphs: [
          'What happens when you drag next Tuesday’s standup from 10:00 AM to 2:00 PM while leaving every other Tuesday unchanged? Your calendar creates a second VEVENT sharing the exact same UID as the master series, adds a RECURRENCE-ID matching the original 10:00 AM slot it is replacing, and puts the new 2:00 PM time in DTSTART.',
          'Understanding that pattern also explains why you will occasionally see duplicate UID notices in validators: a master series and its RECURRENCE-ID exception are supposed to share a UID! Learn how UID and SEQUENCE interact across invite updates in [[/blog/how-calendar-invites-work-ics|how calendar invites work]].',
        ],
        code: `# Exception overriding the Feb 2 occurrence only\nBEGIN:VEVENT\nUID:team-standup-901@example.com\nRECURRENCE-ID;TZID=America/New_York:20270202T100000\nDTSTART;TZID=America/New_York:20270202T140000\nDTEND;TZID=America/New_York:20270202T143000\nSUMMARY:Team Standup (Moved to Afternoon)\nEND:VEVENT`,
      },
      {
        heading: 'Common recurring-event import problems',
        paragraphs: [
          'Recurring series trigger some of the sneakiest bugs across Google, Outlook, and Apple Calendar. Keep an eye out for these four traps:',
        ],
        bullets: [
          'UNTIL format mismatch: RFC 5545 requires UNTIL to be in UTC (ending in Z) whenever DTSTART is a timed event with TZID. Using a local UNTIL without Z causes certain clients to drop the final occurrence.',
          'Mixing COUNT and UNTIL: Combining both in one RRULE violates RFC 5545 and can cause outright import rejection.',
          'Invalid BYDAY vs DTSTART: If DTSTART falls on a Monday while RRULE says FREQ=WEEKLY;BYDAY=WE, some older apps create an extra stray event on Monday before starting the Wednesday pattern.',
          'DST shifts on UTC series: Always anchor recurring meetings to a TZID rather than UTC, as explained in [[/blog/understanding-rfc-5545-timezones|our RFC 5545 timezone explainer]] and [[/blog/ics-timezone-issues-wrong-time-fix|our timezone troubleshooting guide]].',
        ],
      },
      {
        heading: 'Testing recurring rules and quick FAQ',
        paragraphs: [
          'Always validate hand-written RRULE files before distributing them to colleagues, and test importing them into a temporary secondary calendar first so removing a mistake takes one click instead of manual cleanup across months of dates.',
          'Does every calendar app support complex BYSETPOS or monthly negative offsets like -1FR? Most modern desktop and web clients (Google Calendar, Apple Calendar, and Outlook) support common BYDAY and INTERVAL combinations reliably, though very complex multi-rule sets can behave differently on older phones. When publishing schedules to a wide audience, keep rules simple and verify the rendered dates after importing.',
          'Explore more practical format breakdowns, troubleshooting checklists, and invite workflows across [[/blog|all articles on our blog]].',
        ],
      },
    ],
  },
  {
    slug: 'import-ics-google-outlook-apple-calendar',
    title: 'How to Import an ICS File into Google, Outlook and Apple Calendar',
    metaTitle: 'How to Import an ICS File (Google, Outlook, Apple) — ICS Viewer Online',
    metaDescription:
      'Step-by-step instructions to import .ics files into Google Calendar, new and classic Outlook, and Apple Calendar on macOS and iPhone—plus pre-import checks and duplicate fixes.',
    excerpt:
      'Follow exact steps to import .ics schedules into Google Calendar, new and classic Outlook, and Apple Calendar on Mac and iPhone without duplicates or surprises.',
    publishedAt: 'December 15, 2026',
    readTime: '8 min read',
    category: 'Workflows',
    relatedSlugs: ['why-ics-file-wont-import', 'fix-broken-ics-file-guide'],
    sections: [
      {
        heading: 'Quick checks before you import any .ics file',
        paragraphs: [
          'Once you import a multi-event .ics file into your primary calendar, undoing a broken schedule or deleting 80 mistimed entries manually is painful. Spending thirty seconds checking the file first saves a lot of cleanup later.',
        ],
        bullets: [
          'Preview the events in [[/|ICS Viewer Online]] locally to confirm the number of events, dates, locations, and organizer.',
          'Check the Validator tab for missing DTSTART, duplicate UID, or malformed line errors.',
          'Verify whether the times match your timezone so you do not shift an entire semester or conference by several hours.',
          'For large unfamiliar schedules, create a brand-new secondary calendar (for example, "Conference 2027") and import into that instead of your main personal calendar.',
        ],
      },
      {
        heading: 'Google Calendar (desktop web browser)',
        paragraphs: [
          'Google Calendar handles multi-event .ics files most reliably on desktop in a web browser. The mobile app only supports opening single-event files cleanly.',
        ],
        bullets: [
          'Open Google Calendar on your computer and click the Settings gear icon in the top-right corner, then choose Settings.',
          'In the left sidebar, select Import & export.',
          'Under Import, click Select file from your computer and choose your .ics file.',
          'Pick the destination calendar from the Add to calendar dropdown (ideally a dedicated secondary calendar for large schedules).',
          'Click Import. Google displays a confirmation count showing how many events were added.',
        ],
      },
      {
        heading: 'Microsoft Outlook (new Outlook for Windows & web)',
        paragraphs: [
          'New Outlook and Outlook on the web share nearly identical import steps:',
        ],
        bullets: [
          'Switch to the Calendar view from the left icon rail.',
          'Click Add calendar in the left sidebar.',
          'Choose Upload from file.',
          'Browse for your .ics file, select the destination calendar, and click Import.',
        ],
      },
      {
        heading: 'Microsoft Outlook (classic Outlook desktop)',
        paragraphs: [
          'If you use classic Outlook for Windows, you can either double-click single-event files or run the Import/Export wizard for full schedules:',
        ],
        bullets: [
          'Open File → Open & Export → Import/Export.',
          'Select Import an iCalendar (.ics) or vCalendar file (.vcs), then click Next.',
          'Choose your .ics file and click OK.',
          'When prompted, click Open as New to keep imported events isolated in a separate calendar, or Import to merge them into your default calendar.',
        ],
      },
      {
        heading: 'Apple Calendar on macOS',
        paragraphs: [
          'macOS makes importing straightforward and keeps you in control of which iCloud or local calendar receives the file:',
        ],
        bullets: [
          'Open Apple Calendar, then choose File → Import… from the menu bar (or double-click the .ics file in Finder).',
          'Select the .ics file and click Import.',
          'In the destination prompt, choose an existing calendar or select New Calendar… to isolate the schedule safely.',
          'Click OK to finish adding all events.',
        ],
      },
      {
        heading: 'Apple Calendar on iPhone (iOS)',
        paragraphs: [
          'On iPhone, .ics files work best directly from Mail, Safari, or the Files app:',
        ],
        bullets: [
          'Tap the .ics attachment inside Mail or Files to open the native iOS preview sheet.',
          'Review the event summary, start time, and organizer carefully.',
          'Tap Add to Calendar (single event) or Add All (multiple events).',
          'Pick the destination iCloud, Google, or Exchange calendar and tap Done.',
        ],
      },
      {
        heading: 'What to do if events duplicate or the import fails',
        paragraphs: [
          'If importing fails silently or adds fewer events than expected, check [[/blog/why-ics-file-wont-import|why your .ICS file won’t import]] or walk through [[/blog/fix-broken-ics-file-guide|our step-by-step ICS repair guide]]. If importing the same file twice created duplicates, check whether the file lacks UID properties—without a stable UID, calendar apps cannot recognize events they already imported. On the other hand, if all events collapsed into a single entry, they probably share one duplicated UID.',
          'Can you undo a bad import? If you imported into a dedicated secondary calendar as recommended above, simply delete or hide that secondary calendar and start fresh once the file is fixed. If you imported into your primary calendar, compare the original events in [[/|ICS Viewer Online]] so you know the exact date range and titles to remove cleanly.',
          'Importing a schedule versus subscribing to a live feed also behaves differently: importing copies a snapshot of events once, while subscribing polls a remote web URL periodically for updates. Choose import when you have a static .ics file or want full control over edits. Need to clean up event titles or venues before importing? Read [[/blog/ics-vs-csv-which-format-to-use|ICS vs CSV: which format should you use for calendar data?]], or explore [[/blog|every guide on our blog]].',
        ],
      },
    ],
  },
  {
    slug: 'fix-broken-ics-file-guide',
    title: 'How to Fix a Broken ICS File: A Step-by-Step Repair Guide',
    metaTitle: 'How to Fix a Broken ICS File Step by Step — ICS Viewer Online',
    metaDescription:
      'A hands-on repair workflow for corrupted .ics files: validate first, fix BEGIN/END blocks, CRLF folding, escaped punctuation, dates, UID/DTSTAMP, encoding/BOM, and truncation.',
    excerpt:
      'A practical, copy-first repair checklist to turn a rejected or corrupted .ics calendar file back into clean RFC 5545 text that imports smoothly everywhere.',
    publishedAt: 'December 14, 2026',
    readTime: '9 min read',
    category: 'Troubleshooting',
    relatedSlugs: ['why-ics-file-wont-import', 'ics-timezone-issues-wrong-time-fix'],
    sections: [
      {
        heading: 'Safe editing rule: always duplicate the file first',
        paragraphs: [
          'Before opening a broken .ics file in a text editor, save a backup copy (for example, schedule-backup.ics). Use a plain-text or code editor such as VS Code, Notepad++, or BBEdit rather than Microsoft Word or TextEdit in rich-text mode, which silently replace straight quotes with curly quotes and corrupt syntax.',
          'If you want a high-level overview of why calendar clients reject malformed schedules, start with [[/blog/why-ics-file-wont-import|why your .ICS file won’t import]]. The checklist below walks you through repairing a specific file from top to bottom.',
        ],
      },
      {
        heading: 'Step 1: Validate first and capture the exact line numbers',
        paragraphs: [
          'Drop your copy into [[/|ICS Viewer Online]] and open the Validator tab. Write down the error codes and click any line badge to jump straight to that line inside the dark Raw ICS view. Repairing top-to-bottom prevents cascading errors—fixing one unclosed block at line 12 often clears five downstream warnings at once.',
        ],
      },
      {
        heading: 'Step 2: Verify BEGIN/END VCALENDAR and VEVENT pairs',
        paragraphs: [
          'Every file must open with BEGIN:VCALENDAR and close with END:VCALENDAR, and every BEGIN:VEVENT must have a matching END:VEVENT. Nested components like VALARM or VTIMEZONE must also close before their parent ends. Look especially closely at the final lines of the file: truncated downloads often cut off right inside a DESCRIPTION field without ever emitting END:VEVENT or END:VCALENDAR.',
        ],
        code: `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Recovered Calendar//EN\nBEGIN:VEVENT\nUID:fixed-event-001@example.com\nDTSTAMP:20261214T120000Z\nDTSTART:20270120T150000Z\nDTEND:20270120T160000Z\nSUMMARY:Recovered Meeting\nEND:VEVENT\nEND:VCALENDAR`,
      },
      {
        heading: 'Step 3: Fix broken line endings and RFC 5545 line folding',
        paragraphs: [
          'Officially, RFC 5545 expects CRLF (\\r\\n) line endings and folds lines longer than 75 octets by inserting a newline followed by a single space or tab. Many calendar editors break folding when a description wraps onto a second line without that leading space—causing the parser to see a random sentence with no colon and flag a malformed line.',
        ],
        bullets: [
          'Either merge wrapped description text back onto one line, or indent every continuation line with exactly one leading space.',
          'Avoid blank empty lines inside a VEVENT block; older Outlook parsers sometimes abort when encountering blank lines mid-event.',
          'Use your editor’s line-ending indicator to save with consistent CRLF (Windows) line endings for maximum compatibility.',
        ],
      },
      {
        heading: 'Step 4: Escape raw commas, semicolons, backslashes, and newlines',
        paragraphs: [
          'Inside text values such as SUMMARY, LOCATION, and DESCRIPTION, literal line breaks must be replaced with \\n. Commas should become \\,, semicolons \\;, and literal backslashes \\\\. Be careful not to escape commas inside RRULE (like BYDAY=TU,TH) or multi-value EXDATE lists—those commas are structural syntax.',
        ],
      },
      {
        heading: 'Step 5: Repair invalid dates, times, and reversed ranges',
        paragraphs: [
          'Scan every DTSTART and DTEND line for common formatting slips: hyphens (2027-01-20 instead of 20270120), missing seconds (T1500 instead of T150000), lowercase z instead of Z, or DTEND timestamps earlier than DTSTART. For all-day events, verify that DTEND is at least one day after DTSTART because the end date is exclusive. If your events import fine but land at the wrong hour, follow [[/blog/ics-timezone-issues-wrong-time-fix|our ICS timezone troubleshooting guide]].',
        ],
      },
      {
        heading: 'Step 6: Add missing UID, DTSTAMP, VERSION, and PRODID',
        paragraphs: [
          'Strict calendar servers reject events missing UID or DTSTAMP, and missing VERSION:2.0 or PRODID triggers warnings in almost every importer. Add VERSION:2.0 and PRODID:-//My Calendar//EN directly beneath BEGIN:VCALENDAR. Give each VEVENT a distinct UID (such as event-001@yourdomain.example) and a UTC DTSTAMP recording when you repaired the file.',
        ],
      },
      {
        heading: 'Step 7: Check character encoding, BOM, and truncated downloads',
        paragraphs: [
          'Always save repaired .ics files as UTF-8 without BOM (Byte Order Mark). While Excel loves a UTF-8 BOM on CSV spreadsheets, a stray BOM before BEGIN:VCALENDAR breaks strict iCalendar parsers because the first characters are no longer literally "BEGIN:". Also check for stray HTML tags like <html> or <div>—a classic sign that a broken download link saved a login page with an .ics extension instead of actual calendar data.',
        ],
      },
      {
        heading: 'Step 8: Re-validate and test import into a temporary calendar',
        paragraphs: [
          'Drop your repaired file back into [[/|ICS Viewer Online]] and confirm the validator score climbs cleanly with zero critical errors. Then import into a temporary test calendar using [[/blog/import-ics-google-outlook-apple-calendar|our Google, Outlook, and Apple Calendar import guide]]. Once every event title, date, and description looks right, keep the clean copy as your archive or share it confidently with teammates.',
          'Should I fix a 500-event broken file manually or regenerate it? If the same syntax mistake repeats across every event (such as unescaped commas or missing line-folding spaces), fixing the export script or using careful find-and-replace in a code editor saves hours compared to editing line by line. Always verify your diff before saving, and explore [[/blog|all troubleshooting guides on the blog]] whenever another stubborn file comes along.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
