"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { hospital, nav } from "@/lib/content";

export function SiteHeader({ embedded = false }: { embedded?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = nav.filter((item) => item.href !== "/" && item.href !== "/contact");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`site-header ${embedded ? "is-embedded" : ""}`}>
        <div className="site-header-inner">
          <Link href="/" className="brand-lockup">
            <span className="brand-mark">
              <Image src="/brand/unth-logo.png" alt="UNTH crest" width={40} height={37} priority />
            </span>
            <span>
              <strong>UNTH</strong>
              <em>Ituku-Ozalla</em>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            {links.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link key={item.href} href={item.href} className={active ? "is-active" : ""}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <Link href="/contact" className="header-contact">
              Contact
            </Link>
            <button
              type="button"
              className={`menu-toggle ${open ? "is-open" : ""}`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <i aria-hidden />
              <i aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <>
          <button type="button" className="menu-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />
          <div className="mobile-sheet" id="mobile-nav">
            <div className="mobile-sheet-top">
              <Link href="/" className="brand-lockup" onClick={() => setOpen(false)}>
                <span className="brand-mark">
                  <Image src="/brand/unth-logo.png" alt="" width={40} height={37} />
                </span>
                <span>
                  <strong>UNTH</strong>
                  <em>Ituku-Ozalla</em>
                </span>
              </Link>
              <button type="button" className="menu-toggle is-open" onClick={() => setOpen(false)} style={{ color: "white", display: "grid" }}>
                <span className="sr-only">Close menu</span>
                <i aria-hidden />
                <i aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ))}
              <Link href="/patients" onClick={() => setOpen(false)}>
                Patients
              </Link>
            </nav>
            <div className="mobile-sheet-foot">
              <p style={{ margin: 0 }}>Emergency, 24 hours</p>
              <a href={hospital.phoneHref} className="cta-pill" style={{ width: "fit-content" }}>
                {hospital.phoneDisplay}
                <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
