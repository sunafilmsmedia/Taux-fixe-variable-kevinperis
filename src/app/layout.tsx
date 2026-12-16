import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { META_PIXEL_ID } from "@/lib/pixel";

import Image from "next/image";
import { buyerConfig as broker } from "@/lib/config";

const title = "Taux fixe ou variable? | " + broker.brokerName;
const description = "Explore ton profil hypothécaire en 2 minutes avec " + broker.brokerName
  + ", courtier hypothécaire chez " + broker.agency + ".";

export const metadata: Metadata = {
  metadataBase: new URL(broker.siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "fr_CA",
    title,
    description,
    siteName: broker.brokerName,
    url: broker.siteUrl,
    images: [{ url: broker.brokerPhoto, width: 920, height: 1000, alt: broker.brokerName }],
  },
  twitter: { card: "summary", title, description, images: [broker.brokerPhoto] },
};

const CLARITY_ID = process.env.NEXT_PUBLIC_ENABLE_LIVE_INTEGRATIONS === "true" ? process.env.NEXT_PUBLIC_CLARITY_ID : undefined;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CA">
      <body className="font-sans antialiased">
        {CLARITY_ID && (
          <Script id="ms-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");`}
          </Script>
        )}

        {META_PIXEL_ID && (
          <>
            <Script id="meta-pixel" strategy="afterInteractive">
              {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
            </Script>
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
                alt=""
              />
            </noscript>
          </>
        )}
        {children}
        <footer className="site-footer">
          <div className="site-shell footer-content">
            <a href={broker.brokerWebsite} target="_blank" rel="noopener noreferrer"
              aria-label={"Fiche de " + broker.brokerName + " chez " + broker.agency}>
              <Image unoptimized width={723} height={231} className="agency-logo"
                src="/multi-prets-hypotheques.webp" alt={broker.agency} />
            </a>
            <div className="footer-info">
              <p><strong>{broker.brokerName}</strong> · {broker.regions}</p>
              <div>
                <a href={"tel:" + broker.brokerPhoneTel}>{broker.brokerPhone}</a>
                <a href={"mailto:" + broker.brokerEmail}>{broker.brokerEmail}</a>
              </div>
            </div>
            <a className="credit" href="https://sunafilmsmedia.com" target="_blank" rel="noopener noreferrer">
              Conçu par Suna Films Media
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
