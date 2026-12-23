import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { getSiteContent } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Services",
  description: "Clinical services and departments at UNTH Ituku-Ozalla.",
};

export default async function ServicesPage() {
  const { departments, services } = await getSiteContent();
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

      <section className="service-board">
        {services.map((service, index) => (
          <Reveal key={service.slug}>
            <Link href={`/services/${service.slug}`} className="service-card">
              <div className="media">
                <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 699px) 112px, (max-width: 1119px) 50vw, 280px" />
              </div>
              <div className="copy">
                <p className="kicker">{String(index + 1).padStart(2, "0")} · {service.kicker}</p>
                <h2>{service.name}</h2>
                <p className="muted">{service.summary}</p>
                <span className="service-card-open">Open the page</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>

      <section className="soft-card dept-board" id="departments">
        <div className="dept-board-head">
          <div>
            <p className="kicker">Named by the hospital</p>
            <h2>Departments named by the hospital</h2>
          </div>
          <p className="muted">The featured services sit above. These names are listed with them.</p>
        </div>
        <ul className="dept-list">
          {departments.map((department) => (
            <li key={department}>{department}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
