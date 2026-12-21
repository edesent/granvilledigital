import Link from "next/link";
import GranvilleLogo from "./GranvilleLogo";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <GranvilleLogo />
          <p>Local screens. Local stories.<br />A more connected Granville County.</p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <Link href="/#how">How it works</Link>
          <Link href="/#locations">Locations</Link>
          <Link href="/website-design">Website design</Link>
        </div>
        <div>
          <p className="footer-label">Work with us</p>
          <Link href="/host-partner">Host a screen</Link>
          <Link href="/apply?type=advertiser">Advertise locally</Link>
          <Link href="/apply?type=website">Start a website</Link>
        </div>
        <div className="footer-local">
          <p className="footer-label">Rooted here</p>
          <p>Oxford · Butner · Creedmoor<br />Stem · Stovall</p>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Granville Digital Network</span>
        <span>Proudly serving Granville County, North Carolina</span>
      </div>
    </footer>
  );
}
