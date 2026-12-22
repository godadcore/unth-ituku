import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { departments, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Clinical services and departments at UNTH Ituku-Ozalla.",
};

export default function ServicesPage() {
  return (
    <main className="site-shell">
      <section className="page-hero">
        <div>
          <p className="kicker">Centres and services</p>
          <h1>Centres and services, department by department.</h1>
          <p className="lead">
            These pages follow services the hospital already publishes, including emergency, the cardiothoracic centre, outpatient care, and pharmacy. The wider hospital lists 41 main departments.
          </p>
        </div>
        <div className="page-hero-photo">
          <Image src="/photos/clinicians.jpg" alt="UNTH clinicians in a hospital corridor" fill sizes="42vw" priority />
        </div>
      </section>

      <section className="stack" style={{ marginTop: 14 }}>
        {services.map((service) => (
          <Reveal key={service.slug}>
            <Link href={`/services/${service.slug}`} className="service-tile service-row">
              <div className="media">
                <Image src={service.image} alt={service.imageAlt} fill sizes="220px" />
              </div>
              <div className="copy" style={{ padding: "28px" }}>
                <p className="kicker">{service.kicker}</p>
                <h2 style={{ margin: "8px 0", fontSize: 36 }}>{service.name}</h2>
                <p className="muted" style={{ margin: 0 }}>{service.summary}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>

      <section className="section" id="departments" style={{ paddingBottom: 12 }}>
        <h2 style={{ fontSize: "clamp(32px, 4vw, 46px)", color: "white", margin: 0 }}>Departments named by the hospital</h2>
        <div className="chip-row">
          {departments.map((department) => (
            <span key={department} className="chip">
              {department}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
