import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { services as fallbackServices } from "@/lib/content";
import { getSiteContent } from "@/lib/cms";
import { ArrowMark } from "@/components/arrow-mark";

export function generateStaticParams() {
  return fallbackServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { services } = await getSiteContent();
  const service = services.find((item) => item.slug === slug);
  return { title: service?.name ?? "Service" };
}

async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { hospital, services } = await getSiteContent();
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <main className="site-shell">
      <p className="back-link">
        <Link href="/services">All services</Link>
      </p>
      <section className="page-hero" style={{ marginTop: 12 }}>
        <div>
          <p className="kicker">{service.kicker}</p>
          <h1>{service.name}</h1>
          <p className="lead">{service.summary}</p>
          <a href={hospital.phoneHref} className="cta-pill dark" style={{ marginTop: 22 }}>
            Call {hospital.phoneDisplay}
            <span aria-hidden><ArrowMark /></span>
          </a>
        </div>
        <div className="page-hero-photo">
          <Image src={service.image} alt={service.imageAlt} fill sizes="40vw" priority />
        </div>
      </section>
      <section className="service-facts">
        {service.facts.map((fact) => (
          <article key={fact.label}>
            <p className="kicker">{fact.label}</p>
            <strong>{fact.value}</strong>
          </article>
        ))}
      </section>
      <section className="stack" style={{ margin: "0 0 8px" }}>
        {service.sections.map((section) => (
          <article key={section.title} className="service-block">
            <h2>{section.title}</h2>
            {section.copy ? <p>{section.copy}</p> : null}
            {section.items ? (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </section>
    </main>
  );
}

export default function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense
      fallback={
        <main className="site-shell" style={{ paddingTop: 18 }}>
          <section className="page-hero">
            <p className="lead">Opening this service.</p>
          </section>
        </main>
      }
    >
      <ServiceDetail params={params} />
    </Suspense>
  );
}
