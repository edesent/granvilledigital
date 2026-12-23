import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import GranvilleMap from "@/components/GranvilleMap";
import PricingCalculator from "@/components/PricingCalculator";
import { ADVERTISE_FORM_URL, sampleLocations } from "@/lib/granville-data";
import { getLocalServicePath, localServiceAreas } from "@/lib/local-service-areas";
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
              <p className="hero-lede">Granville Digital Network helps businesses, organizations and events get seen through digital advertising screens inside neighborhood businesses across Granville County.</p>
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
            {localServiceAreas.map((area, index) => <span key={area.slug}><Link href={`/local-advertising/${area.slug}`}>{area.name}</Link>{index < localServiceAreas.length - 1 && <i />}</span>)}
          </div>
        </section>

        <section className="section intro-section">
          <div className="shell narrow centered">
            <p className="eyebrow"><span /> The digital main street</p>
            <h2>Local attention is already happening.<br /><em>We make it useful.</em></h2>
            <p className="section-lede">Your next customer may be waiting for coffee, sitting in a lobby, or browsing a neighborhood shop. Granville Digital Network helps your business show up in that moment—with a clear message that builds recognition and encourages customers to connect.</p>
          </div>
          <div className="shell story-strip" aria-label="How an ad travels through the network">
            <div className="story-card"><span className="story-number">01</span><div className="mini-screen"><div className="mini-ad">YOUR<br />BUSINESS</div><div className="mini-qr" /></div><h3>Your message</h3><p>A clear digital ad featuring your brand, services, events or promotions.</p></div>
            <div className="story-connector"><span>travels to</span></div>
            <div className="story-card"><span className="story-number">02</span><div className="venue-illustration"><span className="awning" /><span className="door" /><span className="window" /></div><h3>A neighborhood screen</h3><p>Placed inside an everyday Granville County venue.</p></div>
            <div className="story-connector"><span>connects with</span></div>
            <div className="story-card"><span className="story-number">03</span><div className="phone-illustration"><span className="phone-scan" /><span className="scan-line" /></div><h3>A local customer</h3><p>They discover your business, remember your message or contact you directly.</p></div>
          </div>
        </section>

        <section className={`section ${styles.section}`} aria-labelledby="photo-story-title">
          <div className={`shell split-heading ${styles.heading}`}>
            <div><p className="eyebrow"><span /> The network in action</p><h2 id="photo-story-title">Local attention, turned into <em>local action.</em></h2></div>
            <p>From campaign planning and customer discovery to host installation and a countywide network, this is how Granville Digital comes to life.</p>
          </div>
          <div className={`shell ${styles.gallery}`}>
            <figure className={`${styles.card} ${styles.feature}`}>
              <Image src="https://o3hectmev11nr3rl.public.blob.vercel-storage.com/church-uploads/nk0j0Eg-MKrdTiJWWHfqpuMbe951kR6q/52E7DB42-773D-485F-A6BE-AA3E4673C0BE-3mogaNgmEmgyYh1qdbPE2FIQieyHrD.png" alt="Granville County business owners connected through a local digital advertising network" fill sizes="(max-width: 680px) 100vw, 58vw" />
              <figcaption><span>The network</span><strong>A connected digital main street</strong></figcaption>
            </figure>
            <figure className={`${styles.card} ${styles.feature}`}>
              <Image src="/images/business-scenes/dd12a3aa-ab93-493f-b9d5-81f1ab269839.png" alt="A coffee shop customer viewing a Granville Digital Network advertisement on a wall-mounted screen" fill sizes="(max-width: 680px) 100vw, 42vw" />
              <figcaption><span>Advertisers</span><strong>Plan the message local customers should notice</strong></figcaption>
            </figure>
            <div className={styles.row}>
              <figure className={styles.card}>
                <Image src="/images/business-scenes/4a4be9aa-21d5-4f28-bce8-741a0a22b594.png" alt="A digital advertising screen inside a welcoming local business" fill sizes="(max-width: 680px) 100vw, 33vw" />
                <figcaption><span>Host venues</span><strong>Useful local discovery while customers wait</strong></figcaption>
              </figure>
              <figure className={styles.card}>
                <Image src="/images/business-scenes/9371cfcf-04c1-4c06-82c3-d43f536cd96f.png" alt="A customer scanning a QR code from a digital advertisement" fill sizes="(max-width: 680px) 100vw, 33vw" />
                <figcaption><span>Engagement</span><strong>Turn local attention into customer connections</strong></figcaption>
              </figure>
              <figure className={styles.card}>
                <Image src="/images/business-scenes/bc4a5e06-1138-45d4-a076-bd34be54f662.png" alt="A technician installing and supporting a local digital advertising screen" fill sizes="(max-width: 680px) 100vw, 33vw" />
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
              ["03", "Add a clear next step", "Choose what fits your message: a phone number, website, event details, social handle or optional QR code. No QR code is required."],
              ["04", "Build local visibility", "Keep your message in front of local customers throughout your campaign."],
            ].map(([number, title, copy]) => <article className="process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </section>

        <section className="section why-section">
          <div className="shell why-layout">
            <div className="sticky-copy"><p className="eyebrow"><span /> Why local screens</p><h2>A modern alternative to the flyer that gets <em>overlooked.</em></h2><p>Put your business inside the flow of local life—without paying to reach people hundreds of miles away.</p><a href="#advertise" className="text-link">Plan a local campaign <Arrow /></a></div>
            <div className="benefit-list">
              {[
                ["01", "Closer to the customer", "Reach people while they are already spending time inside Granville County businesses."],
                ["02", "Easy to act on", "Share contact details, event information or an optional QR code so customers can respond in the way that suits your business."],
                ["03", "Built for local budgets", "Choose the level of reach that makes sense for a growing business, event, or seasonal offer."],
                ["04", "Build brand recognition", "Stay visible to local customers through repeated exposure. QR scan summaries can help measure interest when a QR code is used."],
              ].map(([number, title, copy]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
            </div>
          </div>
        </section>

        <section className="section locations-section" id="locations">
          <div className="shell section-topline"><div><p className="eyebrow eyebrow-light"><span /> The future network</p><h2>Meet customers in the places they <em>already know.</em></h2></div><div className="sample-flag">Demo directory · sample venues</div></div>
          <div className="shell location-grid">
            {sampleLocations.map((location, index) => <Link href={getLocalServicePath(location.area)} className="location-card" key={location.name}><div className="location-top"><span className="location-index">{String(index + 1).padStart(2, "0")}</span><span className="location-category">{location.category}</span></div><div><p className="location-area">{location.area}, NC</p><h3>{location.name}</h3><p>{location.moment}</p></div><span className="location-pin" aria-hidden="true">⌖</span></Link>)}
          </div>
          <div className="shell disclaimer-line"><p>These venue names and placements are illustrative for this website demo. They are not confirmed host partners.</p><Link href="/host-partner">Own a local business? Explore hosting <Arrow /></Link></div>
        </section>

        <PricingCalculator />

        <section className="cta-section" id="advertise">
          <div className="cta-grid grid-lines" /><div className="shell cta-layout"><div><p className="eyebrow eyebrow-light"><span /> Your next customer is nearby</p><h2>Let Granville<br /><em>discover you.</em></h2></div><div className="cta-copy"><p>Tell us what you want local customers to notice. We’ll help shape a campaign around the communities and moments that matter to your business.</p><a href={ADVERTISE_FORM_URL} className="button button-white">Advertise with us <Arrow /></a><span className="placeholder-note">A simple intake now, ready for custom questions and workflow as the network grows.</span></div></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
