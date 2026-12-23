import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { getSiteContent } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Administration",
  description: "Published leadership and administration of the University of Nigeria Teaching Hospital.",
};

function LeaderCard({ role, name }: { role: string; name: string }) {
  return (
    <article className="soft-card leader-card">
      <p className="kicker">{role}</p>
      <h2 style={{ margin: "10px 0 0", fontSize: 26 }}>{name || "Name not published"}</h2>
      {!name ? (
        <p className="muted" style={{ margin: "8px 0 0" }}>
          The hospital leadership pages list this office and do not publish a name.
        </p>
      ) : null}
    </article>
  );
}

export default async function AdministrationPage() {
  const { adminUnits, departmentHeads, expandedManagement, leaders } = await getSiteContent();
  return (
    <main className="site-shell">
      <section className="page-hero">
        <div>
          <p className="kicker">Administration</p>
          <h1>Leadership named by the hospital.</h1>
          <p className="lead">
            These names come from the UNTH leadership page and the management team page. Offices without a published name stay unnamed here.
          </p>
        </div>
        <div className="page-hero-photo">
          <Image src="/photos/staff.jpg" alt="UNTH staff reviewing notes" fill sizes="42vw" priority />
        </div>
      </section>

      <section className="about-index admin-index">
        {[
          ["#cmd", "Chief Medical Director", "The published profile of Prof. Obinna Onodugo."],
          ["#leadership", "Leadership team", "The offices named on the hospital leadership page."],
          ["#management", "Management team", "The expanded management list published by the hospital."],
          ["#heads", "Heads of department", "Names from the hospital heads of department page."],
          ["#units", "Hospital units", "Tenders, works, health visiting, projects, and legal."],
        ].map(([href, title, copy]) => (
          <Link key={href} href={href} className="soft-card index-card">
            <h2>{title}</h2>
            <p className="muted">{copy}</p>
          </Link>
        ))}
      </section>

      <section className="soft-card" id="cmd">
        <p className="kicker">Chief Medical Director</p>
        <h2 style={{ margin: "10px 0 0", fontSize: "clamp(28px, 4vw, 40px)" }}>Prof. Obinna Onodugo</h2>
        <p className="muted">
          The hospital profile says he holds an MBBS, membership and fellowship of the West African College of Physicians, an MBA, and a fellowship in public administration. Before becoming Chief Medical Director he was a lecturer and consultant nephrologist with the College of Medicine of the University of Nigeria and UNTH.
        </p>
        <p className="muted">
          He previously served as Chairman, Medical Advisory Committee, and as Director of Clinical Services. The profile says his aim is for UNTH Ituku-Ozalla to become the best in West Africa.
        </p>
      </section>

      <section className="leader-grid" id="leadership">
        {leaders.map((person) => (
          <Reveal key={person.role}>
            <LeaderCard role={person.role} name={person.name} />
          </Reveal>
        ))}
      </section>

      <section className="section" id="management">
        <h2 style={{ fontSize: "clamp(32px, 4vw, 44px)", color: "white", margin: 0 }}>Management team</h2>
        <div className="leader-grid" style={{ marginTop: 16 }}>
          {expandedManagement.map((person) => (
            <Reveal key={person.role}>
              <LeaderCard role={person.role} name={person.name} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" id="heads">
        <h2 style={{ fontSize: "clamp(32px, 4vw, 44px)", color: "white", margin: 0 }}>Heads of department</h2>
        <p style={{ color: "white", margin: "10px 0 0", maxWidth: "62ch" }}>
          These names come from the hospital heads of department page. Offices left blank on that page are not given a name here.
        </p>
        <div className="head-grid" style={{ marginTop: 16 }}>
          {departmentHeads.map((person) => (
            <Reveal key={person.role}>
              <LeaderCard role={person.role} name={person.name} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" id="units" style={{ paddingBottom: 8 }}>
        <h2 style={{ fontSize: "clamp(32px, 4vw, 44px)", color: "white", margin: 0 }}>Administration units</h2>
        <div className="unit-grid" style={{ marginTop: 16 }}>
          {adminUnits.map((unit) => (
            <article key={unit.title} className="soft-card unit-card">
              <h3>{unit.title}</h3>
              <p className="muted">{unit.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
