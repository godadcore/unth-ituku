import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { schools } from "@/lib/content";

export const metadata: Metadata = {
  title: "Training",
  description: "Schools and training programmes at the University of Nigeria Teaching Hospital.",
};

export default function TrainingPage() {
  return (
    <main className="site-shell">
      <section className="page-hero">
        <div>
          <p className="kicker">Education and training</p>
          <h1>Train where specialist care is practised.</h1>
          <p className="lead">
            The hospital history lists nine training schools and programmes. Several school pages publish the length of study and when applications open.
          </p>
        </div>
        <div className="page-hero-photo">
          <Image src="/photos/training.jpg" alt="A trainee working at a computer during UNTH internship preparation" fill sizes="42vw" priority />
        </div>
      </section>

      <section className="section" style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
        {schools.map((school) => (
          <Reveal key={school.name}>
            <article className="soft-card">
              <h2 style={{ margin: 0, fontSize: 28 }}>{school.name}</h2>
              <p className="muted" style={{ margin: "12px 0 0" }}>{school.copy}</p>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="soft-card" style={{ margin: "14px 0 8px" }}>
        <h2 style={{ margin: 0, fontSize: 32 }}>Where the schools currently sit</h2>
        <p className="muted" style={{ margin: "12px 0 0", maxWidth: "70ch" }}>
          The hospital history says these schools currently operate at the old site, with plans to provide structures for them on the new site. Clinical services moved to Ituku-Ozalla in 2007.
        </p>
      </section>
    </main>
  );
}
