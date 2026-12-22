import Image from "next/image";
import Link from "next/link";
import { HeroMark } from "@/components/marks";
import { PeopleRail } from "@/components/people-rail";
import { ServiceRail } from "@/components/service-rail";
import { VisitPlanner } from "@/components/visit-planner";
import { hospital, news, publishedFacts } from "@/lib/content";

export default function HomePage() {
  return (
    <main className="site-shell">
      <section className="hero-card">
        <div>
          <h1>Service to humanity.</h1>
          <p className="lead">
            University of Nigeria Teaching Hospital, Ituku-Ozalla. Specialist care, training, and research. Emergency service is open 24 hours.
          </p>
        </div>
        <div className="hero-art">
          <HeroMark />
        </div>
        <div className="hero-side">
          <h2>Specialist care, taught here.</h2>
          <p>The permanent site sits 21 kilometres from Enugu. Call the hospital for emergency care.</p>
          <div className="hero-actions">
            <a href={hospital.phoneHref} className="cta-pill dark">
              Call {hospital.phoneDisplay}
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
        <p className="hero-watermark">Service to humanity</p>
      </section>

      <section className="about-band">
        <div className="about-band-copy">
          <p className="kicker">About UNTH</p>
          <h2>A teaching hospital, built for specialist care.</h2>
          <p>
            The hospital provides care, trains health workers, and conducts research. Clinical services moved to Ituku-Ozalla on 8 January 2007. The Chief Medical Director is Prof. Obinna Onodugo.
          </p>
          <Link href="/about" className="cta-pill" style={{ marginTop: 22 }}>
            Hospital story
            <span aria-hidden>↗</span>
          </Link>
        </div>
        <div className="about-band-photo" aria-hidden />
        <div className="stat-band">
          {publishedFacts.map((fact) => (
            <div key={fact.label}>
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="kicker">Services</p>
          <h2>Specialist care, named by the work.</h2>
          <p>These cards follow services the hospital already publishes. Open a card for the published detail.</p>
        </div>
        <ServiceRail />
        <div style={{ display: "flex", justifyContent: "center", marginTop: 22 }}>
          <Link href="/services" className="cta-pill dark">
            All services
            <span aria-hidden>↗</span>
          </Link>
        </div>
      </section>

      <section className="section people-layout">
        <div>
          <p className="kicker">On the site</p>
          <h2>Photographs from the hospital.</h2>
          <p className="muted">These pictures come from pages the hospital has published. Each card names the place or the work shown.</p>
          <Link href="/training" className="cta-pill" style={{ marginTop: 18 }}>
            See training
            <span aria-hidden>↗</span>
          </Link>
        </div>
        <PeopleRail />
      </section>

      <VisitPlanner />

      <section className="section">
        <div className="section-head">
          <p className="kicker">News</p>
          <h2>From the hospital.</h2>
        </div>
        <div className="news-list">
          {news.slice(0, 3).map((item, index) => (
            <a key={item.title} href={item.href} className="news-card">
              <strong>{String(index + 1).padStart(2, "0")}</strong>
              <span>
                <span className="kicker">{item.date}</span>
                <span className="display" style={{ display: "block", fontSize: 26, marginTop: 8 }}>{item.title}</span>
                <span className="muted" style={{ display: "block", marginTop: 8 }}>{item.copy}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 28 }}>
        <div className="page-hero">
          <div>
            <p className="kicker">Contact</p>
            <h2 style={{ margin: "12px 0 0", fontSize: "clamp(32px, 4vw, 48px)", color: "var(--green-deep)" }}>Reach the hospital directly.</h2>
            <p className="lead">The contact form opens an email. It does not book a clinic slot. For emergency care, call {hospital.phoneDisplay}.</p>
            <Link href="/contact" className="cta-pill dark" style={{ marginTop: 18 }}>
              Contact
              <span aria-hidden>↗</span>
            </Link>
          </div>
          <div className="page-hero-photo">
            <Image src="/photos/gate.jpg" alt="Entrance gates of UNTH Ituku-Ozalla" fill sizes="42vw" />
          </div>
        </div>
      </section>
    </main>
  );
}
