import Image from "next/image";
import Link from "next/link";
import { ArrowMark } from "@/components/arrow-mark";

export default function NotFound() {
  return (
    <main className="site-shell" style={{ padding: "28px 0" }}>
      <section className="soft-card" style={{ textAlign: "center", padding: "48px 24px" }}>
        <span className="brand-mark" style={{ margin: "0 auto" }}>
          <Image src="/brand/unth-logo.png" alt="" width={40} height={37} />
        </span>
        <p className="kicker" style={{ marginTop: 18 }}>Page not found</p>
        <h1 style={{ margin: "12px auto 0", maxWidth: "14ch", fontSize: "clamp(40px, 6vw, 64px)" }}>
          This corridor does not lead to a ward.
        </h1>
        <p className="muted" style={{ margin: "16px auto 0", maxWidth: "46ch" }}>
          The page you asked for is not on this website concept. Return home, or call the hospital if you need care.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
          <Link href="/" className="cta-pill dark">
            Back home
            <span aria-hidden><ArrowMark /></span>
          </Link>
          <Link href="/contact" className="cta-pill">
            Contact
            <span aria-hidden><ArrowMark /></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
