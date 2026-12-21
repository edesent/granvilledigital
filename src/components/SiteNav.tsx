"use client";

import { useState } from "react";
import Link from "next/link";
import GranvilleLogo from "./GranvilleLogo";

export default function SiteNav({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={`site-header ${dark ? "site-header-dark" : ""}`}>
      <div className="nav-shell">
        <Link href="/" className="nav-brand" aria-label="Granville Digital Network home">
          <GranvilleLogo surface={dark ? "dark" : "light"} />
        </Link>
        <button className="menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="main-nav">
          <span /> <span /> <span />
          <span className="sr-only">Toggle navigation</span>
        </button>
        <nav id="main-nav" className={`nav-links ${open ? "nav-links-open" : ""}`}>
          <Link href="/#how" onClick={() => setOpen(false)}>How it works</Link>
          <Link href="/#locations" onClick={() => setOpen(false)}>Locations</Link>
          <Link href="/#packages" onClick={() => setOpen(false)}>Packages</Link>
          <Link href="/website-design" onClick={() => setOpen(false)}>Websites</Link>
          <Link href="/host-partner" onClick={() => setOpen(false)}>Host a screen</Link>
          <Link href="/#advertise" className="button button-small" onClick={() => setOpen(false)}>Advertise locally</Link>
        </nav>
      </div>
    </header>
  );
}
