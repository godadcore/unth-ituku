"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSiteContent } from "@/components/content-provider";
import { nav, navMenus } from "@/lib/content";
import { ArrowMark } from "@/components/arrow-mark";

export function SiteHeader({ embedded = false }: { embedded?: boolean }) {
  const pathname = usePathname();
  const { hospital } = useSiteContent();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const links = nav.filter((item) => item.href !== "/" && item.href !== "/contact");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeButton.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closeMobile();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function closeMobile() {
    setOpen(false);
    setMobileGroup(null);
    menuButton.current?.focus();
  }

  return (
    <>
      <header
        className={`site-header ${embedded ? "is-embedded" : ""}`}
        onMouseLeave={() => setMenu(null)}
      >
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
              const linksForItem = navMenus[item.href];
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              if (!linksForItem) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={active ? "is-active" : ""}
                    onMouseEnter={() => setMenu(null)}
                  >
                    {item.label}
                  </Link>
                );
              }
              return (
                <div
                  key={item.href}
                  className="nav-item"
                  onMouseEnter={() => setMenu(item.href)}
                  onFocus={() => setMenu(item.href)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node)) setMenu(null);
                  }}
                >
                  <Link
                    href={item.href}
                    className={`nav-trigger ${active || menu === item.href ? "is-active" : ""}`}
                    aria-expanded={menu === item.href}
                    onClick={() => setMenu(null)}
                  >
                    {item.label}
                  </Link>
                  {menu === item.href ? (
                    <div className="nav-drop">
                      {linksForItem.map((link) => (
                        <Link key={link.href + link.label} href={link.href} onClick={() => setMenu(null)}>
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="header-actions">
            <Link href="/contact" className="header-contact" onMouseEnter={() => setMenu(null)}>
              Contact
            </Link>
            <button
              ref={menuButton}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(true)}
            >
              <span className="sr-only">Open menu</span>
              <i aria-hidden />
              <i aria-hidden />
            </button>
          </div>
        </div>

      </header>

      {open ? (
        <>
          <button type="button" className="menu-backdrop" aria-label="Close menu" onClick={closeMobile} />
          <div className="mobile-sheet" id="mobile-nav">
            <div className="mobile-sheet-top">
              <Link href="/" className="brand-lockup" onClick={closeMobile}>
                <span className="brand-mark">
                  <Image src="/brand/unth-logo.png" alt="" width={40} height={37} />
                </span>
                <span>
                  <strong>UNTH</strong>
                  <em>Ituku-Ozalla</em>
                </span>
              </Link>
              <button ref={closeButton} type="button" className="menu-close" onClick={closeMobile}>
                <span className="sr-only">Close menu</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <nav aria-label="Mobile">
              {nav.map((item) => {
                const linksForItem = navMenus[item.href];
                if (!linksForItem) {
                  return (
                    <Link key={item.href} href={item.href} onClick={closeMobile}>
                      {item.label}
                    </Link>
                  );
                }
                const expanded = mobileGroup === item.href;
                return (
                  <div key={item.href} className="mobile-group">
                    <div className="mobile-group-row">
                      <Link href={item.href} onClick={closeMobile}>
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-label={`${expanded ? "Hide" : "Show"} ${item.label} pages`}
                        onClick={() => setMobileGroup((current) => (current === item.href ? null : item.href))}
                      >
                        {expanded ? "Hide" : "Pages"}
                      </button>
                    </div>
                    {expanded ? (
                      <div className="mobile-submenu">
                        {linksForItem.map((link) => (
                          <Link key={link.href + link.label} href={link.href} onClick={closeMobile}>
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
              <Link href="/patients" onClick={closeMobile}>
                Patients
              </Link>
            </nav>
            <div className="mobile-sheet-foot">
              <p style={{ margin: 0 }}>Emergency, 24 hours</p>
              <a href={hospital.phoneHref} className="cta-pill" style={{ width: "fit-content" }}>
                {hospital.phoneDisplay}
                <span aria-hidden><ArrowMark /></span>
              </a>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
