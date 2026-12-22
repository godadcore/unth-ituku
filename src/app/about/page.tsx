import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { hospital, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "History, mission, and leadership of the University of Nigeria Teaching Hospital.",
};

const milestones = [
  ["Early 20th century", "Opened as a healthcare centre for Africans."],
  ["1960", "Became a General Hospital after independence."],
  ["1970", "Transformed into a Specialist Hospital on 1 July."],
  ["1974", "Taken over by the Federal Military Government. First open heart surgery in Nigeria."],
  ["1976", "Became independent, with its own Management Board."],
  ["2007", "Services moved to the permanent site at Ituku-Ozalla on 8 January."],
];

export default function AboutPage() {
  return (
    <main className="site-shell">
      <section className="page-hero">
        <div>
          <p className="kicker">About UNTH</p>
          <h1>A long road to Ituku-Ozalla.</h1>
          <p className="lead">
            The hospital began early in the 20th century. Today it serves from the permanent site, 21 kilometres from Enugu.
          </p>
        </div>
        <div className="page-hero-photo">
          <Image src="/photos/campus.jpg" alt="Aerial view of the UNTH entrance at Ituku-Ozalla" fill sizes="42vw" priority />
        </div>
      </section>

      <section className="section" style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
        <Reveal>
          <article className="soft-card">
            <h2 style={{ fontSize: "clamp(30px, 4vw, 42px)", margin: 0 }}>Mission, vision, and the way staff are asked to work.</h2>
            <p className="muted" style={{ marginTop: 16 }}>
              Mission: we provide quality training, research and specialist healthcare for our clients in a friendly environment with excellence in cardiothoracic services.
            </p>
            <p className="muted">
              Vision: to be the best destination for specialized healthcare, training and research in West Africa by 2027.
            </p>
          </article>
        </Reveal>
        <Reveal>
          <div className="soft-card">
            <p className="kicker">Core values</p>
            <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {values.map((value) => (
                <li key={value} style={{ background: "var(--mist)", borderRadius: 16, padding: "12px 14px", fontSize: 14 }}>
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="section">
        <h2 style={{ fontSize: "clamp(34px, 4vw, 48px)", color: "var(--green-deep)", margin: 0 }}>Milestones</h2>
        <div className="stack" style={{ marginTop: 16 }}>
          {milestones.map(([year, copy]) => (
            <Reveal key={year}>
              <article className="soft-card" style={{ display: "grid", gap: 8, gridTemplateColumns: "minmax(120px, 180px) 1fr" }}>
                <p className="display" style={{ margin: 0, color: "var(--green)", fontSize: 24 }}>{year}</p>
                <p className="muted" style={{ margin: 0 }}>{copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", paddingBottom: 12 }}>
        {[
          ["Permanent site", "Ituku-Ozalla, 21 kilometres from Enugu, on the Enugu-Port Harcourt Expressway."],
          ["Reach", "41 main departments and three outposts at Obukpa, Abagana, and Isuochi."],
          ["Leadership", `Chief Medical Director: Prof. Obinna Onodugo. Contact ${hospital.phoneDisplay}.`],
        ].map(([title, copy]) => (
          <article key={title} className="soft-card" style={{ background: "var(--green-deep)", color: "white" }}>
            <h3 style={{ margin: 0, fontSize: 26 }}>{title}</h3>
            <p style={{ margin: "12px 0 0", color: "rgba(255,255,255,0.78)", lineHeight: 1.6 }}>{copy}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
