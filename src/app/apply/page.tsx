import type { Metadata } from "next";
import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import InquiryForm from "@/components/InquiryForm";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Start a Conversation",
  description: "Ask about local advertising, hosting a Granville Digital Network display, or starting a website project.",
  alternates: { canonical: "/apply" },
  robots: { index: false, follow: true },
};

export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const params = await searchParams;
  const defaultKind = params.type === "host" ? "host" : params.type === "website" ? "website" : "advertiser";

  return <>
    <SiteNav dark />
    <main className="apply-page">
      <section className="apply-intro grid-lines">
        <div className="shell apply-intro-layout">
          <div>
            <p className="eyebrow eyebrow-light"><span /> Start a conversation</p>
            <h1>One simple form.<br /><em>Built to grow.</em></h1>
            <p className="hero-lede">Whether you want to advertise, host a neighborhood screen, or start a website project, share the basics here. The form adapts to the service you choose.</p>
          </div>
          <div className="apply-photo"><Image src="/images/business-scenes/9371cfcf-04c1-4c06-82c3-d43f536cd96f.png" alt="A customer scanning a local business promotion on a digital display" width={1672} height={941} priority /></div>
        </div>
      </section>

      <section className="apply-form-section">
        <div className="shell apply-form-layout">
          <aside className="apply-sidebar">
            <p className="eyebrow"><span /> A practical first version</p>
            <h2>Ready now.<br /><em>Better later.</em></h2>
            <p>This working form sends each inquiry straight to Granville Digital Network. It starts simple on purpose and can grow with uploads, qualification, automation, and CRM routing.</p>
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
    <SiteFooter />
  </>;
}
