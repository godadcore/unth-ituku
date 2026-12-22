import type { Metadata } from "next";
import Image from "next/image";
import { expandedManagement, leaders } from "@/lib/content";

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

export default function AdministrationPage() {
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

      <section className="leader-grid">
        {leaders.map((person) => (
          <LeaderCard key={person.role} role={person.role} name={person.name} />
        ))}
      </section>

      <section className="section">
        <h2 style={{ fontSize: "clamp(32px, 4vw, 44px)", color: "white", margin: 0 }}>Expanded management</h2>
        <div className="leader-grid" style={{ marginTop: 16 }}>
          {expandedManagement.map((person) => (
            <LeaderCard key={person.role} role={person.role} name={person.name} />
          ))}
        </div>
      </section>
    </main>
  );
}
