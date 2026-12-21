import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { ADVERTISE_FORM_URL } from "@/lib/granville-data";
import { getLocalServiceArea, localServiceAreas } from "@/lib/local-service-areas";
import styles from "../local-advertising.module.css";

type PageProps = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return localServiceAreas.map((area) => ({ city: area.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  const area = getLocalServiceArea(city);
  if (!area) return {};
  const title = `Local Digital Advertising in ${area.name}, NC`;
  const description = `Reach ${area.name} customers with a managed 30-day Granville Digital Network campaign, local screen placement, and a QR-enabled call to action.`;
  return {
    title,
    description,
    keywords: [`${area.name} NC advertising`, `digital advertising ${area.name} NC`, `local advertising ${area.name}`, "Granville County advertising"],
    alternates: { canonical: `/local-advertising/${area.slug}` },
    openGraph: { title, description, url: `/local-advertising/${area.slug}`, images: [{ url: area.image, alt: area.imageAlt }] },
  };
}

export default async function LocalAdvertisingCityPage({ params }: PageProps) {
  const { city } = await params;
  const area = getLocalServiceArea(city);
  if (!area) notFound();
  const pageUrl = `https://granvilledigital-cyan.vercel.app/local-advertising/${area.slug}`;
  const nearbyAreas = localServiceAreas.filter((item) => item.slug !== area.slug);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Local Digital Advertising in ${area.name}, North Carolina`,
    description: area.introduction,
    url: pageUrl,
    provider: { "@type": "AdvertisingAgency", name: "Granville Digital Network", url: "https://granvilledigital-cyan.vercel.app" },
    areaServed: { "@type": "City", name: `${area.name}, North Carolina` },
    serviceType: "Local digital screen advertising",
    offers: { "@type": "Offer", price: "134", priceCurrency: "USD", description: "30-day campaign with one primary advertising location" },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: area.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://granvilledigital-cyan.vercel.app" },
      { "@type": "ListItem", position: 2, name: "Local Advertising", item: "https://granvilledigital-cyan.vercel.app/local-advertising" },
      { "@type": "ListItem", position: 3, name: `${area.name}, NC`, item: pageUrl },
    ],
  };

  return (
    <>
      <SiteNav dark />
      <main>
        <section className={styles.hero}>
          <div className={`shell ${styles.heroLayout}`}>
            <div className={styles.heroCopy}>
              <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="/local-advertising">Local advertising</Link><span>›</span><span>{area.name}</span></nav>
              <p className="eyebrow eyebrow-light"><span /> {area.eyebrow}</p>
              <h1>Digital advertising in <em>{area.name}, NC.</em></h1>
              <p>{area.hero}</p>
              <div className={styles.heroActions}><a href={ADVERTISE_FORM_URL} className="button button-bright">Advertise in {area.name} <span>↗</span></a><Link href="/#packages" className="text-link text-link-light">See pricing <span>↗</span></Link></div>
            </div>
            <div className={styles.heroImage}><Image src={area.image} alt={area.imageAlt} fill priority sizes="(max-width: 1000px) 100vw, 42vw" /></div>
          </div>
        </section>

        <section className="section">
          <div className={`shell ${styles.contentGrid}`}>
            <div className={styles.introCopy}><p className="eyebrow"><span /> Local attention, useful action</p><h2>Built around how {area.name} customers already move.</h2><p>{area.introduction}</p><p>{area.localValue}</p></div>
            <div className={styles.detailStack}>
              <article className={styles.detailCard}><span>Good campaign fits</span><h3>Businesses and organizations</h3><ul>{area.bestFor.map((item) => <li key={item}>{item}</li>)}</ul></article>
              <article className={styles.detailCard}><span>Where attention happens</span><h3>Everyday customer moments</h3><ul>{area.customerMoments.map((item) => <li key={item}>{item}</li>)}</ul></article>
              <article className={styles.detailCard}><span>What the campaign can do</span><h3>Clear local goals</h3><ul>{area.goals.map((item) => <li key={item}>{item}</li>)}</ul></article>
            </div>
          </div>
        </section>

        <section className={`section ${styles.offerSection}`}>
          <div className={`shell ${styles.offerGrid}`}>
            <div><p className="eyebrow eyebrow-light"><span /> Standard campaign</p><h2>Start in {area.name}.<br /><em>Expand when it makes sense.</em></h2><p className="hero-lede">The standard campaign gives your business one full month of managed local visibility. Additional locations are $50 each and can extend the message to more available Granville Digital Network screens.</p></div>
            <div className={styles.offerPanel}><div className={styles.offerPrice}><strong>$134</strong><span>per month</span></div><ul><li>30-day advertising campaign</li><li>One primary advertising location</li><li>15-second digital advertisement</li><li>Daily rotation during business hours</li><li>Professionally managed scheduling</li><li>No long-term commitment</li></ul><a href={ADVERTISE_FORM_URL} className="button button-bright">Start your {area.name} campaign <span>↗</span></a></div>
          </div>
        </section>

        <section className="section">
          <div className="shell narrow centered"><p className="eyebrow"><span /> Local advertising FAQ</p><h2>Questions from {area.name} <em>businesses.</em></h2></div>
          <div className={styles.faqList}>{area.faqs.map((faq) => <article className={styles.faqItem} key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></article>)}</div>
        </section>

        <section className={styles.nearby}><div className="shell"><p className="eyebrow"><span /> More Granville County service areas</p><h2>Build reach beyond <em>{area.name}.</em></h2><div className={styles.nearbyLinks}>{nearbyAreas.map((item) => <Link href={`/local-advertising/${item.slug}`} key={item.slug}>{item.name}, NC</Link>)}</div></div></section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
