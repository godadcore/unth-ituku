import Image from "next/image";
import Link from "next/link";
import { hospital, nav } from "@/lib/content";

export function SiteFooter() {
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
            {hospital.name}, {hospital.place}.
          </p>
        </div>
        <div className="footer-links">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="footer-meta">
          <p className="footer-label">Contact</p>
          <p>{hospital.phoneDisplay}</p>
          <p>{hospital.email}</p>
          <p>Ituku-Ozalla, Enugu</p>
        </div>
        <div className="footer-meta">
          <p className="footer-label">Emergency</p>
          <p>Open 24 hours, Monday to Sunday.</p>
          <p>Clinic times are confirmed by the hospital.</p>
          <p className="footer-credit">Website concept. Designed and built by Bodunde Emmanuel.</p>
        </div>
      </div>
    </footer>
  );
}
