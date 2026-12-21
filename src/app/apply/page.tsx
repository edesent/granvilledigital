import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import GranvilleLogo from "@/components/GranvilleLogo";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Start a Conversation",
  description: "Ask about local advertising or hosting a Granville Digital Network display.",
};

export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const params = await searchParams;
  const defaultKind = params.type === "host" ? "host" : "advertiser";

  return <>
    <SiteNav dark />
    <main className="apply-page">
      <section className="apply-intro grid-lines">
        <div className="shell apply-intro-layout">
          <div>
            <p className="eyebrow eyebrow-light"><span /> Start a conversation</p>
            <h1>One simple form.<br /><em>Built to grow.</em></h1>
            <p className="hero-lede">Whether you want to advertise or host a neighborhood screen, share the basics here. The form can evolve with smarter qualification, file uploads, routing, and follow-up as the network grows.</p>
          </div>
          <div className="apply-photo"><Image src="/images/business-scenes/03-qr-engagement.png" alt="A customer scanning a local business promotion on a digital display" width={1672} height={941} priority /></div>
        </div>
      </section>

      <section className="apply-form-section">
        <div className="shell apply-form-layout">
          <aside className="apply-sidebar">
            <p className="eyebrow"><span /> A practical first version</p>
            <h2>Ready now.<br /><em>Better later.</em></h2>
            <p>This working form sends each inquiry straight to Granville Digital Network. It starts simple on purpose—and Eli can add the next layer whenever the business needs it.</p>
            <ul>
              <li><span>01</span> Questions tailored by inquiry type</li>
              <li><span>02</span> Direct email delivery with Reply-To</li>
              <li><span>03</span> Spam protection and validation</li>
              <li><span>04</span> Ready for automations and CRM routing</li>
            </ul>
          </aside>
          <div className="inquiry-card"><InquiryForm defaultKind={defaultKind} /></div>
        </div>
      </section>
    </main>
    <footer className="footer"><div className="shell footer-grid"><div><GranvilleLogo /><p>Local screens. Local stories.<br />A more connected Granville County.</p></div><div><p className="footer-label">Explore</p><Link href="/">Advertiser home</Link><Link href="/#how">How it works</Link><Link href="/#locations">Sample locations</Link></div><div><p className="footer-label">Partner</p><Link href="/apply?type=host">Apply to host</Link><Link href="/apply?type=advertiser">Advertise locally</Link></div><div className="footer-local"><p className="footer-label">Rooted here</p><p>Oxford · Butner · Creedmoor<br />Stem · Stovall</p></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Granville Digital Network</span><span>Website concept · working form demonstration</span></div></footer>
  </>;
}
