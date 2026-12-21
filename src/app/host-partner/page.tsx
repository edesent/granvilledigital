import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import GranvilleLogo from "@/components/GranvilleLogo";
import { HOST_FORM_URL } from "@/lib/granville-data";

export const metadata = { title: "Become a Host Partner", description: "Explore hosting a Granville Digital Network display at your Granville County business." };

export default function HostPartnerPage() {
  return <>
    <SiteNav dark />
    <main>
      <section className="host-hero"><div className="host-pattern grid-lines" /><div className="shell host-hero-layout"><div><p className="eyebrow eyebrow-light"><span /> Built for local business owners</p><h1>Put your screen to work for the <em>whole neighborhood.</em></h1><p className="hero-lede">Host a Granville Digital Network display and give customers a fresh way to discover nearby businesses, offers, and community moments—at no cost to your venue.</p><div className="hero-actions"><a href={HOST_FORM_URL} target="_blank" rel="noreferrer" className="button button-bright">Apply to host <span>↗</span></a><Link href="/" className="text-link text-link-light">See the advertiser journey <span>↗</span></Link></div><p className="placeholder-note placeholder-note-light">Launch support · Eli can build the host-partner application for you.</p></div><div className="host-device" aria-label="Concept of a Granville Digital Network screen inside a host venue"><div className="device-frame"><div className="device-top"><span>GRANVILLE</span><i /></div><div className="device-ad"><small>NOW DISCOVERING</small><strong>LOCAL<br />BUSINESS</strong><p>Right here in Granville County</p><div className="device-qr" /></div></div><span className="device-stand" /><div className="host-device-tag"><strong>$0</strong><span>sample host cost</span></div></div></div></section>

      <section className="host-intro section"><div className="shell narrow centered"><p className="eyebrow"><span /> A better waiting-room moment</p><h2>Useful for your guests.<br /><em>Effortless for your team.</em></h2><p className="section-lede">A polished display adds fresh local content to your space while Granville Digital Network handles the advertising experience.</p></div><div className="shell host-benefit-grid">{[
        ["No host fee", "The proposed host model includes the display and placement at no cost to participating venues."],
        ["Fresh local discovery", "Give customers another reason to look up, scan, and learn about nearby businesses."],
        ["Simple placement", "A compact, modern setup designed to fit naturally into customer-facing spaces."],
        ["Community-minded", "Help independent Granville County businesses become more visible to local customers."],
      ].map(([title,copy],i)=><article key={title}><span>{String(i+1).padStart(2,"0")}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

      <section className="section section-dark host-process"><div className="shell split-heading"><div><p className="eyebrow eyebrow-light"><span /> Hosting, step by step</p><h2>From “I’m interested”<br />to <em>screen-ready.</em></h2></div><p>A straightforward path designed around your space and your customers.</p></div><div className="shell host-steps">{[
        ["01","Tell us about your venue","Share your business type, location, and the customer-facing space you have in mind."],
        ["02","Plan the right placement","Together, choose a visible spot that fits naturally without disrupting your day-to-day."],
        ["03","Welcome the network","Once the display is installed, your guests can discover and scan local messages."],
      ].map(([n,t,c])=><article key={n}><span className="host-step-number">{n}</span><div><h3>{t}</h3><p>{c}</p></div></article>)}</div></section>

      <section className="host-fit section"><div className="shell host-fit-layout"><div><p className="eyebrow"><span /> A natural fit</p><h2>Spaces where people <em>pause.</em></h2><p>Host screens are designed for customer-facing environments where visitors have a few minutes to notice something new.</p></div><div className="fit-cloud"><span>Cafes</span><span>Barbershops</span><span>Salons</span><span>Waiting rooms</span><span>Fitness centers</span><span>Restaurants</span><span>Auto-service lobbies</span><span>Independent retail</span></div></div></section>

      <section className="cta-section host-cta"><div className="cta-grid grid-lines" /><div className="shell cta-layout"><div><p className="eyebrow eyebrow-light"><span /> Join the local network</p><h2>Your space can help Granville <em>connect.</em></h2></div><div className="cta-copy"><p>Share a few details about your venue and start a conversation about hosting a neighborhood screen.</p><a href={HOST_FORM_URL} target="_blank" rel="noreferrer" className="button button-white">Become a host partner <span>↗</span></a><span className="placeholder-note">Your final application can be custom-built for the way you want to qualify hosts.</span></div></div></section>
    </main>
    <footer className="footer"><div className="shell footer-grid"><div><GranvilleLogo /><p>Local screens. Local stories.<br />A more connected Granville County.</p></div><div><p className="footer-label">Explore</p><Link href="/">Advertiser home</Link><Link href="/#how">How it works</Link><Link href="/#locations">Sample locations</Link></div><div><p className="footer-label">Partner</p><a href={HOST_FORM_URL} target="_blank" rel="noreferrer">Apply to host</a><Link href="/#packages">Advertise locally</Link></div><div className="footer-local"><p className="footer-label">Rooted here</p><p>Oxford · Butner · Creedmoor<br />Stem · Stovall</p></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Granville Digital Network</span><span>Website concept · sample content clearly marked</span></div></footer>
  </>;
}
