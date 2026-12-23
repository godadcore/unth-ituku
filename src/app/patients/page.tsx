import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { getSiteContent } from "@/lib/cms";
import { ArrowMark } from "@/components/arrow-mark";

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

export default async function PatientsPage() {
  const { hospital, patientRights } = await getSiteContent();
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
            <span aria-hidden><ArrowMark /></span>
          </a>
        </div>
        <div className="page-hero-photo">
          <Image src="/photos/staff.jpg" alt="UNTH staff reviewing a patient folder" fill sizes="42vw" priority />
        </div>
      </section>

      <section className="patient-grid">
        {[
          ["Emergency", "Open 24 hours, Monday to Sunday. Use the published hospital line."],
          ["Outpatient", "Adult outpatient clinics run Monday to Friday, 8am to 3.30pm. Be punctual at the agreed time."],
          ["Payment", "Pay for treatment promptly, or discuss difficulty with Medical Social Service or the UNTH Foundation."],
        ].map(([title, copy]) => (
          <Reveal key={title}>
            <article className="soft-card patient-card">
              <h2>{title}</h2>
              <p className="muted">{copy}</p>
              {title === "Payment" ? (
                <Link href="/foundation" className="text-link">Read the foundation note</Link>
              ) : null}
            </article>
          </Reveal>
        ))}
      </section>

      <section className="rights-grid">
        <div className="soft-card rights-card">
          <h2>Patient rights</h2>
          <ul>
            {patientRights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="soft-card">
          <h2>Patient responsibilities</h2>
          <ul className="muted">
            {responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
