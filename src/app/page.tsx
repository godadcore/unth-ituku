import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { CrossField } from "@/components/cross-field";
import { FilmFrame } from "@/components/film-frame";
import { PeopleRail } from "@/components/people-rail";
import { ServiceRail } from "@/components/service-rail";
import { SiteHeader } from "@/components/site-header";
import { StoryBoard } from "@/components/story-board";
import { VisitPlanner } from "@/components/visit-planner";
import { getSiteContent } from "@/lib/cms";
import { ArrowMark } from "@/components/arrow-mark";

export default async function HomePage() {
  const { films, hospital, publishedFacts } = await getSiteContent();
  return (
    <main className="board">
      <section className="board-card hero-card">
        <SiteHeader embedded />
        <div className="hero-grid">
          <div>
            <h1>Service to humanity starts here.</h1>
            <p className="lead">
              University of Nigeria Teaching Hospital, Ituku-Ozalla. Specialist care, training, and research. Emergency service is open 24 hours.
            </p>
          </div>
          <div className="hero-art">
            <CrossField />
          </div>
          <div className="hero-side">
            <h2>Specialist care, taught here.</h2>
            <p>The permanent site sits 21 kilometres from Enugu. Call the hospital for emergency care.</p>
            <a href={hospital.phoneHref} className="cta-pill dark">
              Call {hospital.phoneDisplay}
              <span aria-hidden><ArrowMark /></span>
            </a>
          </div>
        </div>
        <p className="hero-watermark">Service to humanity</p>
      </section>

      <section className="board-card about-card">
        <div className="about-photo">
          <p className="about-tag">About</p>
          <h2>A teaching hospital. Discover the Ituku-Ozalla site.</h2>
          <p>
            The hospital provides care, trains health workers, and conducts research. Clinical services moved here on 8 January 2007. The Chief Medical Director is Prof. Obinna Onodugo.
          </p>
          <Link href="/about" className="cta-pill">
            Hospital story
            <span aria-hidden><ArrowMark /></span>
          </Link>
        </div>
        <div className="stat-band">
          {publishedFacts.map((fact) => (
            <div key={fact.label}>
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="board-card section-card">
        <div className="section-head">
          <p className="kicker">From the hospital</p>
          <h2>Watch the hospital speak for itself.</h2>
          <p>These are the two videos published on the UNTH home page and the history page.</p>
        </div>
        <div className="film-grid">
          <div>
            <FilmFrame title={films.welcome.title} youtubeId={films.welcome.id} />
            <p className="muted" style={{ margin: "10px 4px 0" }}>{films.welcome.title}</p>
          </div>
          <div>
            <FilmFrame title={films.story.title} youtubeId={films.story.id} />
            <p className="muted" style={{ margin: "10px 4px 0" }}>{films.story.title}</p>
          </div>
        </div>
      </section>

      <section className="board-card section-card">
        <div className="section-head">
          <p className="kicker">Services</p>
          <h2>Specialist care, named by the work.</h2>
          <p>These cards follow services the hospital already publishes. Open a card for the published detail.</p>
        </div>
        <ServiceRail />
        <div className="section-action">
          <Link href="/services" className="cta-pill dark">
            All services
            <span aria-hidden><ArrowMark /></span>
          </Link>
        </div>
      </section>

      <section className="board-card people-layout">
        <div>
          <p className="kicker">On the site</p>
          <h2>Photographs from the hospital.</h2>
          <p className="muted">These pictures come from pages the hospital has published. Each card names the place or the work shown.</p>
          <Link href="/training" className="cta-pill outline">
            See training
            <span aria-hidden><ArrowMark /></span>
          </Link>
        </div>
        <PeopleRail />
      </section>

      <VisitPlanner />
      <StoryBoard />

      <section className="board-card consult-card">
        <div className="consult-art consult-art-left">
          <Image src="/art/consult-tooth.png" alt="" width={357} height={776} unoptimized />
        </div>
        <div className="consult-copy">
          <p className="kicker">Contact</p>
          <h2>Write to the hospital.</h2>
          <p>Leave a name, a phone number, and the service you want to ask about. The form opens an email. It does not book a clinic slot.</p>
          <ContactForm />
        </div>
        <div className="consult-art consult-art-right">
          <Image src="/art/hero-cross.png" alt="" width={764} height={745} unoptimized />
        </div>
      </section>
    </main>
  );
}
