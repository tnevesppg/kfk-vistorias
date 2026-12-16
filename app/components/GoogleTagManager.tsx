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

/**
 * Tag Manager, loaded only after the visitor allows "Estatísticas" in the cookie notice.
 * Consent Mode v2 starts denied and is updated with the choice, so tags that honour it stay off until allowed.
 */
export default function GoogleTagManager() {
  const [liberado, setLiberado] = useState(false);

  useEffect(() => {
    if (!GTM_ID) return;
    gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", wait_for_update: 500 });
    const aplicar = (c: Consent | null) => {
      const stats = !!c?.stats;
      gtag("consent", "update", { analytics_storage: stats ? "granted" : "denied" });
      if (stats) setLiberado(true);
    };
    const t = window.setTimeout(() => aplicar(readConsent()), 0);
    const ouvir = (e: Event) => aplicar((e as CustomEvent<Consent>).detail);
    window.addEventListener(CHANGE_EVENT, ouvir);
    return () => {
      clearTimeout(t);
      window.removeEventListener(CHANGE_EVENT, ouvir);
    };
  }, []);

  if (!GTM_ID || !liberado) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}
