import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { ADVERTISE_FORM_URL } from "@/lib/granville-data";
import { localServiceAreas } from "@/lib/local-service-areas";
import { SITE_URL } from "@/lib/site-metadata";
import styles from "./local-advertising.module.css";

export const metadata: Metadata = {
  title: "Local Digital Advertising in Granville County, NC",
  description: "Reach customers across Oxford, Creedmoor, Butner, Stem, and Stovall with local digital screen advertising from Granville Digital Network.",
  alternates: { canonical: "/local-advertising" },
  openGraph: {
    title: "Local Digital Advertising in Granville County, NC",
    description: "Local screens, managed campaigns, and flexible advertising messages for Granville County businesses.",
    url: "/local-advertising",
  },
};

export default function LocalAdvertisingPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Local Digital Advertising in Granville County",
    provider: { "@type": "AdvertisingAgency", "@id": `${SITE_URL}/#organization`, name: "Granville Digital Network", url: SITE_URL },
    areaServed: localServiceAreas.map((area) => ({ "@type": "City", name: `${area.name}, North Carolina` })),
    serviceType: "Local digital screen advertising",
    offers: { "@type": "Offer", price: "134", priceCurrency: "USD", description: "30-day standard advertising campaign with one primary location" },
  };

  return (
    <>
      <SiteNav dark />
      <main>
        <section className={styles.hero}>
          <div className={`shell ${styles.heroLayout}`}>
            <div className={styles.heroCopy}>
              <p className="eyebrow eyebrow-light"><span /> Granville County advertising</p>
              <h1>Local screens for the communities your customers call <em>home.</em></h1>
              <p>Build a 30-day campaign around Oxford, Creedmoor, Butner, Stem, Stovall, or a wider mix of Granville County locations. Every campaign features a clear 15-second message tailored to your goals, whether that means brand awareness, phone inquiries, event promotion or an optional QR code.</p>
              <div className={styles.heroActions}>
                <a href={ADVERTISE_FORM_URL} className="button button-bright">Start an advertising inquiry <span>↗</span></a>
                <Link href="/#packages" className="text-link text-link-light">View campaign pricing <span>↗</span></Link>
              </div>
            </div>
            <div className={styles.heroAreaPanel}>
              <p>Granville County service areas</p>
              {localServiceAreas.map((area, index) => (
                <Link href={`/local-advertising/${area.slug}`} key={area.slug}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{area.name}, NC</strong>
                  <i aria-hidden="true">↗</i>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="shell narrow centered">
            <p className="eyebrow"><span /> Choose a community</p>
            <h2>Local reach starts with a place people <em>recognize.</em></h2>
            <p className="section-lede">Each service-area page explains how Granville Digital Network can support the businesses, customer moments, and campaign goals common to that community.</p>
          </div>
          <div className={`shell ${styles.areaGrid}`}>
            {localServiceAreas.map((area) => (
              <Link href={`/local-advertising/${area.slug}`} className={styles.areaCard} key={area.slug}>
                <span>Local advertising</span>
                <div><h2>{area.name}, NC</h2><p>{area.eyebrow}</p></div>
              </Link>
            ))}
          </div>
        </section>

        <section className={`section ${styles.offerSection}`}>
          <div className={`shell ${styles.offerGrid}`}>
            <div><p className="eyebrow eyebrow-light"><span /> One clear starting point</p><h2>A managed local campaign for <em>$134 per month.</em></h2><p className="hero-lede">Start with one primary advertising location. Add available network locations when your campaign needs more reach, and add a managed website only when it helps customers take the next step.</p></div>
            <div className={styles.offerPanel}>
              <div className={styles.offerPrice}><strong>$134</strong><span>per month</span></div>
              <ul><li>30-day advertising campaign</li><li>One primary advertising location</li><li>15-second digital advertisement</li><li>Daily rotation during business hours</li><li>Professionally managed scheduling</li><li>No long-term commitment</li></ul>
              <Link href="/#packages" className="button button-bright">Build your campaign <span>↗</span></Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
    </>
  );
}
