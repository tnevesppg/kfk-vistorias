"use client";

import { openCookiePrefs } from "@/lib/cookies";

/** Opens the cookie preferences panel; used in the footer and in the cookie policy. */
export default function PreferenciasCookies({ className = "", children = "Preferências de cookies" }: { className?: string; children?: React.ReactNode }) {
  return (
    <button type="button" onClick={openCookiePrefs} className={className}>
      {children}
    </button>
  );
}
