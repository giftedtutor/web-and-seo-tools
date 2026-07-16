"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { CONSENT_KEY, getConsentStatus, setConsentStatus } from "@/lib/consent";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("cookie-consent-change", onStoreChange);
  return () => window.removeEventListener("cookie-consent-change", onStoreChange);
}

export function CookieConsent() {
  const consent = useSyncExternalStore(
    subscribe,
    () => getConsentStatus(),
    () => null
  );

  if (consent) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-[100] border-t border-slate-200 bg-white p-4 shadow-2xl sm:p-6"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 pr-8">
          <p className="text-sm font-medium text-slate-900">
            We value your privacy
          </p>
          <p className="mt-1 text-sm text-slate-500">
            We use cookies for analytics and personalized advertising through
            Google AdSense. You can accept all cookies, or decline non-essential
            ones. Read our{" "}
            <Link href="/privacy" className="text-indigo-700 underline hover:text-indigo-800">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/cookies" className="text-indigo-700 underline hover:text-indigo-800">
              Cookie Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setConsentStatus("declined")}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => setConsentStatus("accepted")}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Accept All
          </button>
        </div>
        <button
          type="button"
          onClick={() => setConsentStatus("declined")}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 sm:hidden"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export { CONSENT_KEY };
