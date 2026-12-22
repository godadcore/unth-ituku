import Image from "next/image";
import Link from "next/link";
import { CarePath } from "@/components/care-path";
import { ParticleField } from "@/components/particle-field";
import { Reveal } from "@/components/reveal";
import { hospital, news, publishedFacts, services } from "@/lib/content";

const places = [
  {
    href: "/services/emergency",
    kicker: "Emergency",
    title: "Open through the night",
    copy: "Hospital staff with the published ambulance service.",
    image: "/photos/ambulance.jpg",
    alt: "UNTH staff standing with a hospital ambulance",
  },
  {
    href: "/services/cardiothoracic",
    kicker: "Cardiothoracic",
    title: "Centre of excellence",
    copy: "Staff from the cardiothoracic centre.",
    image: "/photos/cardio-team.jpg",
    alt: "Staff of the UNTH cardiothoracic centre",
  },
  {
    href: "/training",
    kicker: "Training",
    title: "Clinicians in training",
    copy: "Nurses reviewing a folder on the hospital site.",
    image: "/photos/staff.jpg",
    alt: "UNTH nurses reviewing a patient folder",
  },
  {
    href: "/about",
    kicker: "The team",
    title: "Care on this campus",
    copy: "Clinicians photographed in a UNTH corridor.",
    image: "/photos/clinicians.jpg",
    alt: "UNTH clinicians standing in a hospital corridor",
  },
];

export default function HomePage() {
  return (
    <main>
      <div className="board">
        <section className="stat-band" aria-label="Published hospital facts">
          {publishedFacts.map((fact) => (
            <div key={fact.label}>
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </div>
          ))}
        </section>

        <section className="hero-card">
          <div>
            <p className="kicker">University of Nigeria Teaching Hospital</p>
            <h1>Service to humanity.</h1>
            <p className="lead">
              Specialist care, training, and research at Ituku-Ozalla. Emergency service is open 24 hours, Monday to Sunday.
            </p>
          </div>
          <div className="hero-particles">
            <ParticleField variant="helix" />
          </div>
          <div className="hero-side">
            <h2>Specialist care, taught here.</h2>
            <p>
              The permanent site sits 21 kilometres from Enugu. Call the hospital for emergency care.
            </p>
            <div className="hero-actions">
              <a href={hospital.phoneHref} className="cta-pill dark">
                {hospital.phoneDisplay}
                <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="about-band">
          <div className="about-band-copy">
            <p className="kicker">About UNTH</p>
            <h2>A teaching hospital, built for specialist care.</h2>
            <p>
              The hospital provides care, trains health workers, and conducts research.
              Clinical services moved to Ituku-Ozalla on 8 January 2007. The Chief Medical Director is Prof. Obinna Onodugo.
            </p>
            <Link href="/about" className="cta-pill" style={{ marginTop: 22 }}>
              Hospital story
              <span aria-hidden>↗</span>
            </Link>
          </div>
          <div className="about-band-photo">
            <Image src="/photos/wards.jpg" alt="Aerial view of UNTH ward blocks at Ituku-Ozalla" fill sizes="(max-width: 1039px) 100vw, 46vw" />
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <p className="kicker">On the site</p>
              <h2>Photographs from the hospital.</h2>
            </div>
          </div>
          <div className="portrait-grid">
            {places.map((place) => (
              <Reveal key={place.title}>
                <Link href={place.href} className="portrait-card">
                  <div className="media">
                    <Image src={place.image} alt={place.alt} fill sizes="(max-width: 640px) 100vw, 25vw" />
                  </div>
                  <div className="copy">
                    <p className="kicker">{place.kicker}</p>
                    <h3>{place.title}</h3>
                    <p>{place.copy}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      <CarePath />

      <div className="board">
        <section className="section">
          <div className="section-head">
            <div>
              <p className="kicker">Services</p>
              <h2>Departments the hospital publishes.</h2>
            </div>
            <Link href="/services" className="cta-pill">
              All services
              <span aria-hidden>↗</span>
            </Link>
          </div>
          <div className="service-grid">
            {services.slice(0, 4).map((service) => (
              <Reveal key={service.slug}>
                <Link href={`/services/${service.slug}`} className="service-tile">
                  <div className="media">
                    <Image src={service.image} alt={service.imageAlt} fill sizes="180px" />
                  </div>
                  <div className="copy">
                    <p className="kicker">{service.kicker}</p>
                    <h3>{service.name}</h3>
                    <p>{service.summary}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <p className="kicker">News</p>
              <h2>From the hospital.</h2>
            </div>
          </div>
          <div className="news-list">
            {news.slice(0, 3).map((item, index) => (
              <a key={item.title} href={item.href} className="news-card">
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <span>
                  <span className="kicker">{item.date}</span>
                  <span className="display" style={{ display: "block", fontSize: 28, marginTop: 8 }}>{item.title}</span>
                  <span className="muted" style={{ display: "block", marginTop: 8 }}>{item.copy}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
