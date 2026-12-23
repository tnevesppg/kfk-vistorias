"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CHANGE_EVENT, GTM_ID, readConsent, type Consent } from "@/lib/cookies";

type Layer = unknown[];
const layer = (): Layer => ((window as unknown as { dataLayer: Layer }).dataLayer ??= []);
// Google's gtag() pushes the `arguments` object itself, not an array
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  layer().push(arguments);
}

const NEGADO = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" } as const;

/** Consent Mode v2 signals for a saved choice: Estatísticas drive analytics, Marketing drives the three ad signals. */
const sinais = (c: Consent | null) => {
  const g = (ok: boolean) => (ok ? "granted" : "denied");
  return { ad_storage: g(!!c?.marketing), ad_user_data: g(!!c?.marketing), ad_personalization: g(!!c?.marketing), analytics_storage: g(!!c?.stats) };
};

/**
 * Tag Manager, loaded only after the visitor allows "Estatísticas" or "Marketing" in the cookie notice.
 * Consent Mode v2 starts denied on all four signals and is updated with the choice (also with "denied" when it is
 * withdrawn), so tags that honour it stay off until allowed. The default and the saved choice are queued in the
 * dataLayer before the Tag Manager script is added.
 */
export default function GoogleTagManager() {
  const [liberado, setLiberado] = useState(false);

  useEffect(() => {
    if (!GTM_ID) return;
    gtag("consent", "default", { ...NEGADO, wait_for_update: 500 });
    const aplicar = (c: Consent | null) => {
      gtag("consent", "update", sinais(c));
      if (c?.stats || c?.marketing) setLiberado(true);
    };
    aplicar(readConsent());
    const ouvir = (e: Event) => aplicar((e as CustomEvent<Consent>).detail);
    window.addEventListener(CHANGE_EVENT, ouvir);
    return () => window.removeEventListener(CHANGE_EVENT, ouvir);
  }, []);

  if (!GTM_ID || !liberado) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}
