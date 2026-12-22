import type { Metadata } from "next";
import Image from "next/image";
import { FilmFrame } from "@/components/film-frame";
import { films } from "@/lib/content";

export const metadata: Metadata = {
  title: "UNTH Foundation",
  description: "Published work of the UNTH Foundation in patient support, sanitation, and an endowment fund.",
};

export default function FoundationPage() {
  return (
    <main className="site-shell">
      <section className="page-hero">
        <div>
          <p className="kicker">UNTH Foundation</p>
          <h1>Support for patients who cannot pay.</h1>
          <p className="lead">
            The hospital patient page points people in difficulty to Medical Social Service or the UNTH Foundation. The hospital also published a note on the foundation in March 2026.
          </p>
        </div>
        <div className="page-hero-photo">
          <Image src="/photos/wards.jpg" alt="UNTH ward blocks at Ituku-Ozalla" fill sizes="42vw" priority />
        </div>
      </section>

      <section className="soft-card">
        <p className="kicker">From the hospital</p>
        <h2 style={{ margin: "10px 0 16px", fontSize: "clamp(28px, 4vw, 40px)" }}>Care, infrastructure, and patient support.</h2>
        <p className="muted">
          The hospital note says the foundation supports indigent patients, improves sanitation and hygiene, and works through partnerships so financial hardship does not stand in the way of care. It says that support has enabled thousands of vulnerable patients to receive medical attention.
        </p>
        <p className="muted">
          The same note anchors the long-term work in an endowment fund for clinical services, research, and community health programmes.
        </p>
        <FilmFrame title={films.foundation.title} src={films.foundation.src} />
      </section>

      <section className="section" style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        <article className="soft-card">
          <h2 style={{ margin: 0, fontSize: 26 }}>How a patient asks</h2>
          <p className="muted" style={{ margin: "12px 0 0" }}>
            The foundation FAQ says an indigent patient asks through the hospital Medical Social Service Department. The foundation does not provide the medical care. UNTH clinicians do.
          </p>
        </article>
        <article className="soft-card">
          <h2 style={{ margin: 0, fontSize: 26 }}>Indigent Patient Fund</h2>
          <p className="muted" style={{ margin: "12px 0 0" }}>
            The foundation FAQ says this fund helps with hospital bills, medicines, surgery, diagnostic tests, and other essential costs. It also says over 40% of patients at UNTH are indigent.
          </p>
        </article>
        <article className="soft-card">
          <h2 style={{ margin: 0, fontSize: 26 }}>Aku Ruo Uno</h2>
          <p className="muted" style={{ margin: "12px 0 0" }}>
            The foundation describes this endowment as support for healthcare and research at UNTH and across the South East. It says 70% of the principal is preserved, and 30% plus investment returns support designated programmes.
          </p>
        </article>
      </section>

      <section className="soft-card" style={{ marginBottom: 8 }}>
        <h2 style={{ margin: 0, fontSize: 30 }}>Reach the foundation</h2>
        <p className="muted" style={{ margin: "12px 0 0" }}>
          The hospital note gives the foundation phone as +234 802 327 9258 and the website as www.unthfoundation.org. Confirm any gift on that site. This concept does not collect donations.
        </p>
        <a href="https://unthfoundation.org/" className="cta-pill dark" style={{ marginTop: 18 }}>
          Open the foundation site
          <span aria-hidden>↗</span>
        </a>
      </section>
    </main>
  );
}
