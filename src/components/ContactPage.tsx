import { Check, Copy, Mail } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';

interface ContactPageProps {
  onShowToast: (message: string) => void;
}

export function ContactPage({ onShowToast }: ContactPageProps) {
  useDocumentMeta({
    title: 'Contact Us — ICS Viewer Online',
    description:
      'Get in touch with ICS Viewer Online for bug reports, parsing edge cases, feature requests, or privacy inquiries. Direct email: m.huzaifa1abid@gmail.com.',
    path: '/contact',
  });

  const [name, setName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [subject, setSubject] = useState('General inquiry');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      onShowToast('Copied m.huzaifa1abid@gmail.com');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onShowToast('Select and copy m.huzaifa1abid@gmail.com');
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [
      message.trim(),
      '',
      '---',
      `From: ${name.trim() || 'Not provided'}`,
      `Reply email: ${replyEmail.trim() || 'Not provided'}`,
    ];
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `[ICS Viewer Online] ${subject.trim() || 'General inquiry'}`,
    )}&body=${encodeURIComponent(lines.join('\n'))}`;
    window.location.href = mailtoUrl;
    onShowToast('Opening your email client with this message.');
  };

  return (
    <main className="mx-auto max-w-5xl px-5 pt-16 pb-24 sm:px-8 sm:pt-24 sm:pb-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left info column */}
        <div className="lg:col-span-5 animate-fade-rise">
          <p className="text-xs font-medium text-[#525866]">Contact Us</p>
          <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0C10] text-balance">
            Get in touch.
          </h1>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#525866]">
            Questions about a tricky <code className="font-mono text-[13px] text-[#0A0C10]">.ics</code>{' '}
            file, validation rules, blog suggestions, or privacy? Send an email directly—no ticket
            forms or accounts.
          </p>

          <div className="mt-10 border-t border-slate-900/[0.08] pt-8">
            <p className="text-xs font-medium text-[#868C98]">Direct email</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-2 inline-flex items-center gap-2 font-display text-lg font-semibold text-[#0A0C10] transition-colors hover:text-[#0055FF] break-all"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#0055FF]" />
              <span>{CONTACT_EMAIL}</span>
            </a>

            <div className="mt-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-900/12 bg-white px-4 text-xs font-medium text-[#0A0C10] transition-colors hover:bg-slate-50 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Copied email
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#525866]" />
                    Copy email address
                  </>
                )}
              </button>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#868C98]">
              We usually reply within 1–2 business days. Please avoid attaching sensitive personal
              calendars when reporting parser bugs—a minimal anonymized sample works best.
            </p>
          </div>
        </div>

        {/* Right mailto form */}
        <div className="lg:col-span-7 animate-fade-rise-delay-1">
          <form onSubmit={handleSubmit} className="surface-hero rounded-[28px] p-6 sm:p-10 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#525866]">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="mt-2 h-11 w-full rounded-xl border border-slate-900/12 bg-[#FAFAFC] px-4 text-sm text-[#0A0C10] placeholder:text-slate-400 transition-colors focus:border-[#0055FF]/60 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#525866]">
                  Reply email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={replyEmail}
                  onChange={(e) => setReplyEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 h-11 w-full rounded-xl border border-slate-900/12 bg-[#FAFAFC] px-4 text-sm text-[#0A0C10] placeholder:text-slate-400 transition-colors focus:border-[#0055FF]/60 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-[#525866]">
                Topic
              </label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-slate-900/12 bg-[#FAFAFC] px-4 text-sm text-[#0A0C10] transition-colors focus:border-[#0055FF]/60 focus:bg-white focus:outline-none"
              >
                <option value="General inquiry">General inquiry</option>
                <option value="Bug report / parsing issue">Bug report / parsing issue</option>
                <option value="Feature suggestion">Feature suggestion</option>
                <option value="Privacy or policy question">Privacy or policy question</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#525866]">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help…"
                className="mt-2 w-full rounded-xl border border-slate-900/12 bg-[#FAFAFC] p-4 text-sm leading-relaxed text-[#0A0C10] placeholder:text-slate-400 transition-colors focus:border-[#0055FF]/60 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#0055FF] px-7 text-sm font-medium text-white shadow-[0_12px_28px_-10px_rgba(0,85,255,0.45)] transition-all duration-150 hover:bg-[#0044CC] active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                Send via email app
              </button>
              <p className="text-xs text-[#868C98]">
                Opens a pre-filled draft to <span className="font-mono">{CONTACT_EMAIL}</span>
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
