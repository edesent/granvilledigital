import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import styles from "./website-design.module.css";

export const metadata: Metadata = {
  title: "Professional Website Add-On",
  description: "Add a professionally designed, mobile-friendly, managed website to your Granville Digital advertising campaign for $49 per month.",
  alternates: { canonical: "/website-design" },
  openGraph: { url: "/website-design" },
};

const Arrow = () => <span aria-hidden="true">↗</span>;

const services = [
  ["01", "A design that belongs to you", "Built around your business, photos, voice, customers, and goals—not a recycled theme with a new logo."],
  ["02", "Mobile-first from day one", "Clear type, fast pages, and tap-friendly calls to action for the customers finding you from their phones."],
  ["03", "Forms that reach the right inbox", "Quote requests, bookings, applications, and contact forms with validation, spam protection, and direct replies."],
  ["04", "Your domain, connected carefully", "Use the name you already own or choose a new one. We connect it without disrupting the email your business relies on."],
  ["05", "Fast, secure hosting", "SSL, reliable hosting, backups, and the technical maintenance are handled so your site stays available."],
  ["06", "Built to be understood by Google", "Clean page titles, search-friendly structure, a sitemap, and local business details set up correctly from launch."],
  ["07", "Analytics without the guesswork", "See the pages people visit and the actions they take, then use that information to improve the site."],
  ["08", "Ongoing updates and support", "Send us a change or make it by chatting with ChatGPT or Claude. Every update can be reviewed and undone."],
];

const process = [
  ["01", "Tell us about the business", "Share what you do, who you serve, and what a good website should help your customers do next."],
  ["02", "See your concept first", "We design a working concept from your real business before you commit, so you judge your site—not a generic portfolio."],
  ["03", "Shape it and go live", "We refine the words and design, build the remaining pages, connect forms and your domain, and prepare the launch."],
  ["04", "Keep it current", "Update the live site by chatting with ChatGPT or Claude, or send the change to us and let us handle it."],
];

export default function WebsiteDesignPage() {
  return (
    <>
      <SiteNav dark />
      <main>
        <section className={`${styles.hero} grid-lines`}>
          <div className={styles.heroGlow} />
          <div className={`shell ${styles.heroLayout}`}>
            <div className={styles.heroCopy}>
              <p className="eyebrow eyebrow-light"><span /> Optional campaign add-on · $49/month</p>
              <h1>Turn local attention into a digital <em>front door.</em></h1>
              <p className="hero-lede">Add a professional, mobile-friendly website to your Granville Digital advertising campaign, with ongoing management available under your agreed service terms.</p>
              <div className={styles.heroActions}>
                <Link href="/#packages" className="button button-bright">Add it to your campaign <Arrow /></Link>
                <a href="#included" className="text-link text-link-light">See what is included <Arrow /></a>
              </div>
              <p className={styles.ownershipLine}><span>✓</span> You own the website, its content, and your domain.</p>
            </div>

            <div className={styles.deviceStage} aria-label="Responsive website shown on desktop and mobile screens">
              <div className={styles.browserWindow}>
                <div className={styles.browserBar}><i /><i /><i /><span>yourbusiness.com</span></div>
                <div className={styles.mockSite}>
                  <div className={styles.mockNav}><strong>YOUR BUSINESS</strong><span>Services&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span></div>
                  <div className={styles.mockHero}>
                    <small>SERVING GRANVILLE COUNTY</small>
                    <strong>Clear value.<br />One next step.</strong>
                    <span>REQUEST A QUOTE&nbsp; ↗</span>
                  </div>
                  <div className={styles.mockCards}><i /><i /><i /></div>
                </div>
              </div>
              <div className={styles.phoneWindow}>
                <span className={styles.phoneSpeaker} />
                <div className={styles.phoneSite}><small>YOUR BUSINESS</small><strong>Built for the<br />customer in front of you.</strong><span>GET STARTED</span></div>
              </div>
              <div className={styles.liveBadge}><i /> Fast · secure · mobile-ready</div>
            </div>
          </div>
        </section>

        <section className={styles.promiseStrip} aria-label="Website service highlights">
          <div className="shell">
            <span>Optional add-on</span><i /><span>Professional design</span><i /><span>Mobile-friendly</span><i /><span>Ongoing management</span><i /><span>$49 per month</span>
          </div>
        </section>

        <section className="section" id="included">
          <div className={`shell split-heading ${styles.sectionHeading}`}>
            <div><p className="eyebrow"><span /> Your campaign's next step</p><h2>Give interested customers somewhere useful to <em>connect.</em></h2></div>
            <p>Website services support the advertising campaign—they do not replace it. The build is planned around the action you want local customers to take after seeing your ad.</p>
          </div>
          <div className={`shell ${styles.serviceGrid}`}>
            {services.map(([number, title, copy]) => (
              <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </section>

        <section className={`${styles.editSection} grid-lines`}>
          <div className={`shell ${styles.editLayout}`}>
            <div>
              <p className="eyebrow eyebrow-light"><span /> No dashboard to learn</p>
              <h2>Change the site by saying what you <em>need.</em></h2>
              <p>Connect your website to ChatGPT or Claude and describe the update in plain English. Add a service, swap a photo, post an event, or change business hours. The live site updates in about 30 seconds, and every change can be undone.</p>
              <p>If you would rather not touch it, send the update to Granville Digital and we will take care of it.</p>
            </div>
            <div className={styles.chatDemo} aria-label="Example of updating a website through a chat">
              <div className={styles.chatHeader}><span>Website editor</span><i>Connected</i></div>
              <div className={`${styles.message} ${styles.messageUser}`}>Add our spring special to the homepage and send quote requests to our office email.</div>
              <div className={`${styles.message} ${styles.messageReply}`}><strong>Done.</strong> The offer and quote form are live. I also checked the mobile layout.</div>
              <div className={styles.chatStatus}><span>✓</span> Update published · Undo available</div>
            </div>
          </div>
        </section>

        <section className={`section ${styles.processSection}`}>
          <div className="shell narrow centered">
            <p className="eyebrow"><span /> A clear path to launch</p>
            <h2>See it first.<br /><em>Then make it yours.</em></h2>
            <p className="section-lede">You should not have to imagine what a designer might build. Start with a working concept created around your actual business.</p>
          </div>
          <div className={`shell ${styles.processGrid}`}>
            {process.map(([number, title, copy]) => (
              <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </section>

        <section className={styles.fitSection}>
          <div className={`shell ${styles.fitLayout}`}>
            <div><p className="eyebrow"><span /> Built for the county we share</p><h2>One service.<br /><em>Many kinds of work.</em></h2></div>
            <div className={styles.fitCloud}>
              {["Local businesses", "Churches & ministries", "Restaurants & retail", "Home services", "Real estate", "Nonprofits", "Professional services", "New ventures"].map((label) => <span key={label}>{label}</span>)}
            </div>
          </div>
        </section>

        <section className={`cta-section ${styles.cta}`}>
          <div className="cta-grid grid-lines" />
          <div className="shell cta-layout">
            <div><p className="eyebrow eyebrow-light"><span /> Add it when it serves the campaign</p><h2>One ad. Your message. A clear <em>next step.</em></h2></div>
            <div className="cta-copy"><p>Choose the website add-on in the campaign calculator and see the updated monthly total before you apply.</p><Link href="/#packages" className="button button-white">Build your campaign <Arrow /></Link></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
