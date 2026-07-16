"use client";

export function CookieSettingsButton() {
  function openSettings() {
    localStorage.removeItem("cookie-consent");
    window.dispatchEvent(new Event("cookie-consent-change"));
  }

  return (
    <button
      type="button"
      onClick={openSettings}
      className="text-sm text-slate-500 transition-colors hover:text-indigo-600"
    >
      Cookie Settings
    </button>
  );
}
