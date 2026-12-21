import { Cookie } from 'lucide-react';

export type ConsentChoice = 'accepted' | 'declined' | null;

export const CONSENT_STORAGE_KEY = 'icsviewer_cookie_consent';

interface CookieBannerProps {
  visible: boolean;
  onAccept: () => void;
  onDecline: () => void;
  onOpenPrivacy: () => void;
}

export function CookieBanner({ visible, onAccept, onDecline, onOpenPrivacy }: CookieBannerProps) {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="animate-panel-in fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:px-6 sm:pb-5"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-3 rounded-2xl border border-slate-900/10 bg-white/95 p-4 shadow-[0_18px_48px_-14px_rgba(10,12,16,0.2)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-4">
        <div className="flex items-start gap-3">
          <Cookie className="mt-0.5 h-4 w-4 shrink-0 text-[#0055FF]" strokeWidth={1.85} />
          <p className="text-xs leading-relaxed text-[#525866] sm:text-[13px]">
            Your .ics files are always parsed locally and never uploaded. We store your choice in
            this browser and may use cookies for essential functionality and future advertising
            preferences. Read our{' '}
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onOpenPrivacy();
              }}
              className="font-medium text-[#0A0C10] underline underline-offset-4 hover:text-[#0055FF]"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
          <button
            type="button"
            onClick={onDecline}
            className="inline-flex h-9 items-center justify-center rounded-full border border-slate-900/12 bg-white px-4 text-xs font-medium text-[#0A0C10] transition-colors hover:bg-slate-50 active:scale-[0.98] whitespace-nowrap cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#0A0C10] px-4 text-xs font-medium text-white transition-colors hover:bg-[#1F242E] active:scale-[0.98] whitespace-nowrap cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
