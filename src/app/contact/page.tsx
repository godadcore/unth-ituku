import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { hospital } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the University of Nigeria Teaching Hospital, Ituku-Ozalla.",
};

export default function ContactPage() {
  return (
    <main className="site-shell" style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", paddingTop: 18 }}>
      <section className="soft-card" style={{ background: "var(--green-deep)", color: "white", padding: 28 }}>
        <p className="kicker" style={{ color: "rgba(255,255,255,0.72)" }}>Contact</p>
        <h1 style={{ margin: "12px 0 0", fontSize: "clamp(40px, 5vw, 58px)" }}>Reach the hospital directly.</h1>
        <div style={{ marginTop: 24, display: "grid", gap: 8, lineHeight: 1.7, color: "rgba(255,255,255,0.84)" }}>
          <p style={{ margin: 0 }}>{hospital.address}</p>
          <p style={{ margin: 0 }}>{hospital.road}</p>
          <p style={{ margin: 0 }}>Open 24 hours</p>
          <p style={{ margin: 0 }}>
            <a href={hospital.phoneHref}>{hospital.phoneDisplay}</a>
          </p>
          <p style={{ margin: 0 }}>
            <a href={`mailto:${hospital.email}`}>{hospital.email}</a>
          </p>
          <p style={{ margin: 0 }}>
            <a href={`mailto:${hospital.altEmail}`}>{hospital.altEmail}</a>
          </p>
        </div>
      </section>
      <section className="soft-card" style={{ padding: 28 }}>
        <h2 style={{ margin: 0, fontSize: 36 }}>Write to the hospital</h2>
        <p className="muted" style={{ marginTop: 12 }}>
          Use this for a general message. It does not replace a call to emergency.
        </p>
        <div style={{ marginTop: 20 }}>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
