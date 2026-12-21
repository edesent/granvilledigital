import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import GranvilleLogo from "@/components/GranvilleLogo";
import GranvilleMap from "@/components/GranvilleMap";
import { ADVERTISE_FORM_URL, sampleLocations, samplePackages } from "@/lib/granville-data";
import styles from "./photo-gallery.module.css";

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  return (
    <>
      <SiteNav dark />
      <main>
        <section className="hero" id="home">
          <div className="hero-grid grid-lines" />
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="shell hero-layout">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light"><span /> Built for Granville County</p>
              <h1>Be seen where <em>Granville</em> already gathers.</h1>
              <p className="hero-lede">Granville Digital Network turns everyday local stops into discovery points—placing QR-enabled ads inside neighborhood businesses across Oxford and beyond.</p>
              <div className="hero-actions">
                <a href="#packages" className="button button-bright">Explore advertising <Arrow /></a>
                <Link href="/host-partner" className="text-link text-link-light">Become a host partner <Arrow /></Link>
              </div>
              <div className="hero-note">
                <span className="founder-badge">AH</span>
                <p><strong>A local idea, built by Aleik Heggie.</strong><br />Designed to help Granville businesses discover one another.</p>
              </div>
            </div>
            <GranvilleMap />
          </div>
          <div className="town-ribbon" aria-label="Service area">
            <span>Oxford</span><i /> <span>Butner</span><i /> <span>Creedmoor</span><i /> <span>Stem</span><i /> <span>Stovall</span>
          </div>
        </section>

        <section className="section intro-section">
          <div className="shell narrow centered">
            <p className="eyebrow"><span /> The digital main street</p>
            <h2>Local attention is already happening.<br /><em>We make it useful.</em></h2>
            <p className="section-lede">Your next customer may be waiting for coffee, sitting in a lobby, or browsing a neighborhood shop. Granville Digital Network helps your business show up in that moment—with a clear message and a simple scan.</p>
          </div>
          <div className="shell story-strip" aria-label="How an ad travels through the network">
            <div className="story-card"><span className="story-number">01</span><div className="mini-screen"><div className="mini-ad">YOUR<br />BUSINESS</div><div className="mini-qr" /></div><h3>Your message</h3><p>A clean, QR-enabled ad built for quick discovery.</p></div>
            <div className="story-connector"><span>travels to</span></div>
            <div className="story-card"><span className="story-number">02</span><div className="venue-illustration"><span className="awning" /><span className="door" /><span className="window" /></div><h3>A neighborhood screen</h3><p>Placed inside an everyday Granville County venue.</p></div>
            <div className="story-connector"><span>connects with</span></div>
            <div className="story-card"><span className="story-number">03</span><div className="phone-illustration"><span className="phone-scan" /><span className="scan-line" /></div><h3>A local customer</h3><p>They scan, learn more, and take the next step.</p></div>
          </div>
        </section>

        <section className={`section ${styles.section}`} aria-labelledby="photo-story-title">
          <div className={`shell split-heading ${styles.heading}`}>
            <div><p className="eyebrow"><span /> The network in action</p><h2 id="photo-story-title">Local attention, turned into <em>local action.</em></h2></div>
            <p>From the first campaign idea to the moment someone scans—and from host installation to a countywide network—this is how Granville Digital comes to life.</p>
          </div>
          <div className={`shell ${styles.gallery}`}>
            <figure className={`${styles.card} ${styles.feature}`}>
              <Image src="/images/business-scenes/04-community-network.png" alt="Granville County business owners connected through a local digital advertising network" fill sizes="(max-width: 680px) 100vw, 58vw" />
              <figcaption><span>The network</span><strong>A connected digital main street</strong></figcaption>
            </figure>
            <figure className={`${styles.card} ${styles.feature}`}>
              <Image src="/images/business-scenes/01-local-advertiser.png" alt="A local business owner planning a digital advertising campaign" fill sizes="(max-width: 680px) 100vw, 42vw" />
              <figcaption><span>Advertisers</span><strong>Plan the message local customers should notice</strong></figcaption>
            </figure>
            <div className={styles.row}>
              <figure className={styles.card}>
                <Image src="/images/business-scenes/02-host-venue.png" alt="A digital advertising screen inside a welcoming local business" fill sizes="(max-width: 680px) 100vw, 33vw" />
                <figcaption><span>Host venues</span><strong>Useful local discovery while customers wait</strong></figcaption>
              </figure>
              <figure className={styles.card}>
                <Image src="/images/business-scenes/03-qr-engagement.png" alt="A customer scanning a QR code from a digital advertisement" fill sizes="(max-width: 680px) 100vw, 33vw" />
                <figcaption><span>Engagement</span><strong>One simple scan connects interest to action</strong></figcaption>
              </figure>
              <figure className={styles.card}>
                <Image src="/images/business-scenes/05-installation-support.png" alt="A technician installing and supporting a local digital advertising screen" fill sizes="(max-width: 680px) 100vw, 33vw" />
                <figcaption><span>Support</span><strong>Hands-on setup keeps hosting effortless</strong></figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="section section-dark" id="how">
          <div className="shell split-heading">
            <div><p className="eyebrow eyebrow-light"><span /> How it works</p><h2>From local screen<br />to <em>real interest.</em></h2></div>
            <p>Simple enough to understand at a glance. Flexible enough to support a single neighborhood or a countywide campaign.</p>
          </div>
          <div className="shell process-grid">
            {[
              ["01", "Choose your reach", "Select a mix of neighborhood screens near the communities you want to reach."],
              ["02", "Share your offer", "Turn your message, event, or promotion into an easy-to-read digital ad."],
              ["03", "Add a clear next step", "A dedicated QR code sends people to the page, menu, form, or offer you choose."],
              ["04", "Learn from scans", "See how your QR engagement changes over the life of the campaign."],
            ].map(([number, title, copy]) => <article className="process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </section>

        <section className="section why-section">
          <div className="shell why-layout">
            <div className="sticky-copy"><p className="eyebrow"><span /> Why local screens</p><h2>A modern alternative to the flyer that gets <em>overlooked.</em></h2><p>Put your business inside the flow of local life—without paying to reach people hundreds of miles away.</p><a href="#advertise" className="text-link">Plan a local campaign <Arrow /></a></div>
            <div className="benefit-list">
              {[
                ["01", "Closer to the customer", "Reach people while they are already spending time inside Granville County businesses."],
                ["02", "Easy to act on", "Every ad can carry a QR code that turns a quick glance into a visit, inquiry, menu view, or signup."],
                ["03", "Built for local budgets", "Choose the level of reach that makes sense for a growing business, event, or seasonal offer."],
                ["04", "More useful than impressions", "QR scan summaries give you a practical signal of audience interest."],
              ].map(([number, title, copy]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
            </div>
          </div>
        </section>

        <section className="section locations-section" id="locations">
          <div className="shell section-topline"><div><p className="eyebrow eyebrow-light"><span /> The future network</p><h2>Meet customers in the places they <em>already know.</em></h2></div><div className="sample-flag">Demo directory · sample venues</div></div>
          <div className="shell location-grid">
            {sampleLocations.map((location, index) => <article className="location-card" key={location.name}><div className="location-top"><span className="location-index">{String(index + 1).padStart(2, "0")}</span><span className="location-category">{location.category}</span></div><div><p className="location-area">{location.area}, NC</p><h3>{location.name}</h3><p>{location.moment}</p></div><span className="location-pin" aria-hidden="true">⌖</span></article>)}
          </div>
          <div className="shell disclaimer-line"><p>These venue names and placements are illustrative for this website demo. They are not confirmed host partners.</p><Link href="/host-partner">Own a local business? Explore hosting <Arrow /></Link></div>
        </section>

        <section className="section packages-section" id="packages">
          <div className="shell narrow centered"><p className="eyebrow"><span /> Sample campaign paths</p><h2>Start on one street.<br /><em>Grow across Granville.</em></h2><p className="section-lede">Illustrative packages show how the offer could be organized. Final pricing and placement details will be tailored before launch.</p></div>
          <div className="shell package-grid">
            {samplePackages.map((pkg) => <article className={`package-card ${"featured" in pkg && pkg.featured ? "package-featured" : ""}`} key={pkg.name}>{"featured" in pkg && pkg.featured && <span className="popular-label">Best countywide value</span>}<p className="package-name">{pkg.name}</p><div className="package-price">{pkg.price}</div><p className="package-cadence">{pkg.cadence}</p><p className="package-description">{pkg.description}</p><ul>{pkg.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul><a href={ADVERTISE_FORM_URL} className={`button ${"featured" in pkg && pkg.featured ? "button-bright" : "button-outline"}`}>Choose {pkg.name.toLowerCase()} <Arrow /></a></article>)}
          </div>
          <p className="sample-pricing-note">Demo note: all prices, location counts, and package features above are samples—not a final offer.</p>
        </section>

        <section className="cta-section" id="advertise">
          <div className="cta-grid grid-lines" /><div className="shell cta-layout"><div><p className="eyebrow eyebrow-light"><span /> Your next customer is nearby</p><h2>Let Granville<br /><em>discover you.</em></h2></div><div className="cta-copy"><p>Tell us what you want local customers to notice. We’ll help shape a campaign around the communities and moments that matter to your business.</p><a href={ADVERTISE_FORM_URL} className="button button-white">Advertise with us <Arrow /></a><span className="placeholder-note">Working demo form · Eli can customize the questions and workflow as you grow.</span></div></div>
        </section>
      </main>
      <footer className="footer"><div className="shell footer-grid"><div><GranvilleLogo /><p>Local screens. Local stories.<br />A more connected Granville County.</p></div><div><p className="footer-label">Explore</p><a href="#how">How it works</a><a href="#locations">Sample locations</a><a href="#packages">Sample packages</a></div><div><p className="footer-label">Partner</p><Link href="/host-partner">Host a screen</Link><a href={ADVERTISE_FORM_URL}>Advertise locally</a></div><div className="footer-local"><p className="footer-label">Rooted here</p><p>Oxford · Butner · Creedmoor<br />Stem · Stovall</p></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Granville Digital Network</span><span>Website concept · sample content clearly marked</span></div></footer>
    </>
  );
}
