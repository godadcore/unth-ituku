import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { schools } from "@/lib/content";

export const metadata: Metadata = {
  title: "Education and training",
  description: "Schools and training programmes at the University of Nigeria Teaching Hospital.",
};

const schoolIds: Record<string, string> = {
  "School of Nursing": "nursing",
  "School of Biomedical Technology": "biomedical",
  "Medical Records": "records",
  "Medical Laboratory Science": "laboratory",
  "School of Midwifery": "midwifery",
  "Cardiothoracic Nursing": "cardiothoracic",
  "Post Basic Ophthalmic Nursing": "ophthalmic",
  "Nurse Anaesthetist Programme": "anaesthesia",
  "Peri-operative Nursing": "perioperative",
  "Community Health Officers": "community",
};

const historyProgrammes = [
  "School of Nursing",
  "Midwifery",
  "Medical Laboratory Science",
  "Nurse Anaesthetists",
  "Community Health",
  "Post Ophthalmic Nursing",
  "Peri-operative Nursing",
  "Cardiothoracic Nursing",
  "Medical Records",
];

export default function TrainingPage() {
  return (
    <main className="site-shell">
      <section className="page-hero">
        <div>
          <p className="kicker">Education and training</p>
          <h1>Train where specialist care is practised.</h1>
          <p className="lead">
            The hospital history lists nine training schools and programmes. School pages publish the length of study where the hospital has stated it.
          </p>
        </div>
        <div className="page-hero-photo">
          <Image src="/photos/training.jpg" alt="A trainee working at a computer during UNTH internship preparation" fill sizes="42vw" priority />
        </div>
      </section>

      <section className="soft-card">
        <p className="kicker">The nine programmes</p>
        <ol style={{ margin: "14px 0 0", paddingLeft: 20, display: "grid", gap: 8 }}>
          {historyProgrammes.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2 style={{ fontSize: "clamp(32px, 4vw, 44px)", color: "white", margin: "0 0 16px" }}>Schools and programmes</h2>
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
        {schools.map((school) => (
          <Reveal key={school.name}>
            <article className="soft-card" id={schoolIds[school.name]}>
              <h2 style={{ margin: 0, fontSize: 28 }}>{school.name}</h2>
              <p className="muted" style={{ margin: "12px 0 0" }}>{school.copy}</p>
            </article>
          </Reveal>
        ))}
        </div>
      </section>

      <section className="soft-card" style={{ margin: "4px 0 8px" }}>
        <h2 style={{ margin: 0, fontSize: 32 }}>Where the schools currently sit</h2>
        <p className="muted" style={{ margin: "12px 0 0", maxWidth: "70ch" }}>
          The hospital history says these schools currently operate at the old site, with plans to provide structures for them on the new site. Clinical services moved to Ituku-Ozalla in 2007. The hospital also publishes a School of Biomedical Technology page, which supports medical instrumentation and trains biomedical equipment technicians.
        </p>
      </section>
    </main>
  );
}
