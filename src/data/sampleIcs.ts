export const CLEAN_SAMPLE_ICS = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Northstar Product Team//Q1 Schedule//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Q1 Product & Conference Calendar
X-WR-TIMEZONE:America/New_York
BEGIN:VEVENT
UID:conf-summit-2026@northstar.example
DTSTAMP:20261110T140000Z
DTSTART;VALUE=DATE:20270118
DTEND;VALUE=DATE:20270120
SUMMARY:Winter Design Systems Summit
LOCATION:Boston Convention Center, Hall B
DESCRIPTION:Two-day summit covering accessible typography\\, design tokens\\, and component performance across web and mobile teams.\\nBadge pickup opens at 08:00 AM.
CATEGORIES:Conference,Design
STATUS:CONFIRMED
ORGANIZER;CN=Maya Lin:mailto:maya.lin@northstar.example
URL:https://example.org/winter-summit
END:VEVENT
BEGIN:VEVENT
UID:kickoff-sync-2027@northstar.example
DTSTAMP:20261115T093000Z
DTSTART:20270104T150000Z
DTEND:20270104T160000Z
SUMMARY:Q1 Roadmap Kickoff & Milestones
LOCATION:https://meet.example.org/q1-kickoff
DESCRIPTION:Review quarterly launch priorities\\, confirm engineering owners\\, and finalize the February beta checklist.
CATEGORIES:Planning
STATUS:CONFIRMED
ORGANIZER;CN=David Park:mailto:david.park@northstar.example
END:VEVENT
BEGIN:VEVENT
UID:weekly-standup-2027@northstar.example
DTSTAMP:20261118T110000Z
DTSTART;TZID=America/New_York:20270105T100000
DTEND;TZID=America/New_York:20270105T103000
RRULE:FREQ=WEEKLY;BYDAY=TU,TH;COUNT=12
SUMMARY:Core Platform Engineering Standup
LOCATION:Room 4B (Hudson) & Video Bridge
DESCRIPTION:Brief 15-minute blocker sync followed by release-readiness triage for the web parser.
CATEGORIES:Engineering,Recurring
STATUS:CONFIRMED
ORGANIZER;CN=Hannah Brooks:mailto:hannah@northstar.example
END:VEVENT
BEGIN:VEVENT
UID:ux-research-2027@northstar.example
DTSTAMP:20261120T162000Z
DTSTART;TZID=America/Chicago:20270108T130000
DTEND;TZID=America/Chicago:20270108T143000
SUMMARY:Customer Interview Readout: CSV Export Flows
LOCATION:Virtual — Studio Room 2
DESCRIPTION:Synthesize findings from 9 usability sessions focused on calendar imports\\, Excel UTF-8 encoding\\, and validation messaging.
CATEGORIES:Research
STATUS:TENTATIVE
ORGANIZER;CN=Priya Nair:mailto:priya.nair@northstar.example
END:VEVENT
BEGIN:VEVENT
UID:flight-bos-sfo-2027@northstar.example
DTSTAMP:20261121T084500Z
DTSTART:20270121T131500Z
DTEND:20270121T194000Z
SUMMARY:Flight NS 412 — Boston (BOS) to San Francisco (SFO)
LOCATION:Logan International Airport, Terminal C
DESCRIPTION:Confirmation code: 4K9R2T\\nGate check opens 45 minutes prior to boarding. Carry-on included.
CATEGORIES:Travel
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:retro-2026-q4@northstar.example
DTSTAMP:20261201T170000Z
DTSTART:20261214T180000Z
DTEND:20261214T190000Z
SUMMARY:Q4 Release Retrospective
LOCATION:Main Auditorium
DESCRIPTION:Look back at Q4 delivery velocity\\, incident response time\\, and accessibility audit fixes completed before year-end.
CATEGORIES:Retrospective
STATUS:CONFIRMED
ORGANIZER;CN=David Park:mailto:david.park@northstar.example
END:VEVENT
BEGIN:VEVENT
UID:holiday-closure-2027@northstar.example
DTSTAMP:20261205T120000Z
DTSTART;VALUE=DATE:20270101
DTEND;VALUE=DATE:20270102
SUMMARY:New Year's Day (Office Closed)
LOCATION:All Offices
DESCRIPTION:Company-wide holiday. Support rotation remains on call for critical incidents only.
CATEGORIES:Holiday
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

export const ISSUES_SAMPLE_ICS = `BEGIN:VCALENDAR
PRODID:-//Broken Calendar Export//Example//EN
BEGIN:VEVENT
UID:dup-event-100@example.org
DTSTAMP:20261210T100000Z
DTSTART:20270210T140000Z
DTEND:20270210T150000Z
SUMMARY:Quarterly Budget Review
LOCATION:Finance Suite 301
DESCRIPTION:Valid event except VERSION:2.0 is missing at the top of the file.
END:VEVENT
BEGIN:VEVENT
DTSTART:20270212T090000Z
DTEND:20270212T100000Z
LOCATION:Zoom Room A
DESCRIPTION:Missing both UID and SUMMARY fields on this event.
END:VEVENT
BEGIN:VEVENT
UID:missing-start-202@example.org
SUMMARY:Vendor Contract Renewal Call
This line is missing a colon and is malformed
LOCATION:Conference Line 2
END:VEVENT
BEGIN:VEVENT
UID:dup-event-100@example.org
DTSTART:20270215T160000Z
DTEND:20270215T140000Z
SUMMARY:Inverted Time Slot & Duplicate UID
LOCATION:Room 204
DESCRIPTION:DTEND occurs two hours before DTSTART and UID duplicates the first event.
END:VEVENT
END:VCALENDAR`;
