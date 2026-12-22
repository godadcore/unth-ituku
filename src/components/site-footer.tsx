import Image from "next/image";
import Link from "next/link";
import { hospital, nav } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-shell site-footer">
      <div className="footer-panel">
        <div>
          <span className="brand-mark">
            <Image src="/brand/unth-logo.png" alt="UNTH crest" width={40} height={37} />
          </span>
          <p className="display" style={{ fontSize: 32, margin: "16px 0 8px" }}>
            Service to humanity.
          </p>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.72)", lineHeight: 1.6 }}>
            {hospital.name}, {hospital.place}.
          </p>
        </div>
        <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.8 }}>
          <p style={{ margin: 0 }}>{hospital.address}</p>
          <p style={{ margin: 0 }}>
            <a href={hospital.phoneHref}>{hospital.phoneDisplay}</a>
          </p>
          <p style={{ margin: 0 }}>
            <a href={`mailto:${hospital.email}`}>{hospital.email}</a>
          </p>
          <p style={{ marginTop: 18, fontSize: 12, color: "rgba(255,255,255,0.55)" }}>
            Website concept. Designed and built by Bodunde Emmanuel.
          </p>
        </div>
      </div>
    </footer>
  );
}
