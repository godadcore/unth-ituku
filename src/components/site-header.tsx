"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { hospital, nav } from "@/lib/content";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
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
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link key={item.href} href={item.href} className={active ? "is-active" : ""}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <a href={hospital.phoneHref} className="header-call">
              {hospital.phoneDisplay}
            </a>
            <a href={hospital.phoneHref} className="arrow-disc" aria-label={`Call emergency ${hospital.phoneDisplay}`}>
              ↗
            </a>
            <button
              type="button"
              className={`menu-toggle ${open ? "is-open" : ""}`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="mobile-sheet" id="mobile-nav">
          <div className="mobile-sheet-top">
            <Link href="/" className="brand-lockup" onClick={() => setOpen(false)}>
              <span className="brand-mark">
                <Image src="/brand/unth-logo.png" alt="" width={40} height={37} />
              </span>
              <span>
                <strong>UNTH</strong>
                <em>Service to Humanity</em>
              </span>
            </Link>
            <button type="button" className="menu-toggle is-open" onClick={() => setOpen(false)} style={{ color: "white" }}>
              <span className="sr-only">Close menu</span>
              <span aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mobile-sheet-foot">
            <p style={{ margin: 0 }}>Emergency, 24 hours</p>
            <a href={hospital.phoneHref} className="cta-pill" style={{ width: "fit-content" }}>
              {hospital.phoneDisplay}
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
