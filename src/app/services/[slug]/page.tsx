import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { hospital, services } from "@/lib/content";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return { title: service?.name ?? "Service" };
}

async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <main className="site-shell">
      <p style={{ margin: "18px 0 0" }}>
        <Link href="/services" style={{ color: "var(--green)", fontWeight: 650, textDecoration: "none" }}>
          All services
        </Link>
      </p>
      <section className="page-hero" style={{ marginTop: 12 }}>
        <div>
          <p className="kicker">{service.kicker}</p>
          <h1>{service.name}</h1>
          <p className="lead">{service.summary}</p>
          <a href={hospital.phoneHref} className="cta-pill dark" style={{ marginTop: 22 }}>
            Call {hospital.phoneDisplay}
            <span aria-hidden>↗</span>
          </a>
        </div>
        <div className="page-hero-photo">
          <Image src={service.image} alt={service.imageAlt} fill sizes="40vw" priority />
        </div>
      </section>
      <section className="stack" style={{ margin: "14px 0 8px" }}>
        {service.detail.map((line) => (
          <p key={line} className="soft-card" style={{ margin: 0, lineHeight: 1.7 }}>
            {line}
          </p>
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
