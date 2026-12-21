import Link from "next/link";
import GranvilleLogo from "./GranvilleLogo";
import { ADVERTISE_FORM_URL } from "@/lib/granville-data";
import { localServiceAreas } from "@/lib/local-service-areas";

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
          <Link href="/local-advertising">Service areas</Link>
          <Link href="/#packages">Campaign pricing</Link>
        </div>
        <div>
          <p className="footer-label">Work with us</p>
          <Link href="/host-partner">Host a screen</Link>
          <a href={ADVERTISE_FORM_URL}>Advertise locally</a>
          <Link href="/website-design">Website add-on</Link>
        </div>
        <div className="footer-local">
          <p className="footer-label">Rooted here</p>
          {localServiceAreas.map((area) => <Link href={`/local-advertising/${area.slug}`} key={area.slug}>{area.name}, NC</Link>)}
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Granville Digital Network</span>
        <span>Proudly serving Granville County, North Carolina</span>
      </div>
    </footer>
  );
}
