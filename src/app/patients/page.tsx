import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { hospital, patientRights } from "@/lib/content";

export const metadata: Metadata = {
  title: "Patients",
  description: "Emergency care, visiting information, and patient rights at UNTH.",
};

const responsibilities = [
  "Be honest with your doctors about illness, medicines, and medical history.",
  "Follow the recommended treatment.",
  "Treat staff and other patients with dignity and respect.",
  "Arrive on time for the agreed clinic appointment.",
  "Keep the records of your illness.",
  "Know that emergency treatment is not free.",
];

export default function PatientsPage() {
  return (
    <main className="site-shell">
      <section className="page-hero">
        <div>
          <p className="kicker">For patients</p>
          <h1>Come in with a clear next step.</h1>
          <p className="lead">
            Emergency service is open 24 hours. Call {hospital.phoneDisplay}. Bring your records, and arrive on time for clinic.
          </p>
          <a href={hospital.phoneHref} className="cta-pill dark" style={{ marginTop: 22 }}>
            Call the hospital
            <span aria-hidden>↗</span>
          </a>
        </div>
        <div className="page-hero-photo">
          <Image src="/photos/staff.jpg" alt="UNTH staff reviewing a patient folder" fill sizes="42vw" priority />
        </div>
      </section>

      <section className="section" style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        {[
          ["Emergency", "Open 24 hours, Monday to Sunday. Use the published hospital line."],
          ["Outpatient", "Adult outpatient clinics run Monday to Friday, 8am to 3.30pm. Be punctual at the agreed time."],
          ["Payment", "Pay for treatment promptly, or discuss difficulty with Medical Social Service or the UNTH Foundation."],
        ].map(([title, copy]) => (
          <Reveal key={title}>
            <article className="soft-card">
              <h2 style={{ margin: 0, fontSize: 30 }}>{title}</h2>
              <p className="muted" style={{ margin: "12px 0 0" }}>{copy}</p>
              {title === "Payment" ? (
                <Link href="/foundation" className="text-link">Read the foundation note</Link>
              ) : null}
            </article>
          </Reveal>
        ))}
      </section>

      <section className="section" style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", paddingBottom: 8 }}>
        <div className="soft-card" style={{ background: "var(--green-deep)", color: "white" }}>
          <h2 style={{ margin: 0, fontSize: 36 }}>Patient rights</h2>
          <ul style={{ margin: "18px 0 0", paddingLeft: 18, display: "grid", gap: 10, color: "rgba(255,255,255,0.84)", lineHeight: 1.55 }}>
            {patientRights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="soft-card">
          <h2 style={{ margin: 0, fontSize: 36 }}>Patient responsibilities</h2>
          <ul className="muted" style={{ margin: "18px 0 0", paddingLeft: 18, display: "grid", gap: 10 }}>
            {responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
