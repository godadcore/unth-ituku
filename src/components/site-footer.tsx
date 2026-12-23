"use client";

import Image from "next/image";
import Link from "next/link";
import { useSiteContent } from "@/components/content-provider";
import { nav } from "@/lib/content";

export function SiteFooter() {
  const { hospital } = useSiteContent();
  return (
    <footer className="board-card footer-card">
      <div className="footer-panel">
        <div>
          <span className="brand-mark">
            <Image src="/brand/unth-logo.png" alt="UNTH crest" width={40} height={37} />
          </span>
          <p className="display" style={{ fontSize: 28, margin: "16px 0 8px" }}>
            Service to humanity.
          </p>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.78)", lineHeight: 1.6 }}>
            {hospital.shortName}, {hospital.place}.
          </p>
        </div>
        <div className="footer-links">
          {nav.filter((item) => item.href !== "/").map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/patients">Patients</Link>
        </div>
        <div className="footer-meta">
          <p className="footer-label">Contact</p>
          <p>{hospital.phoneDisplay}</p>
          <p>{hospital.email}</p>
          <p>Emergency, 24 hours</p>
        </div>
        <div className="footer-meta footer-note">
          <p className="footer-label">Visit</p>
          <p>Clinic times are confirmed by the hospital.</p>
          <p className="footer-credit">Website concept. Designed and built by Bodunde Emmanuel.</p>
        </div>
      </div>
    </footer>
  );
}
