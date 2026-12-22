import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FilmFrame } from "@/components/film-frame";
import { Reveal } from "@/components/reveal";
import { films, gallery, hospital, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "History, milestones, mission, gallery, and news of the University of Nigeria Teaching Hospital.",
};

const aboutLinks = [
  { href: "#history", title: "UNTH History", copy: "From a colonial healthcare centre to the permanent site at Ituku-Ozalla." },
  { href: "#milestones", title: "Milestones", copy: "Published firsts, commissions, and the move in 2007." },
  { href: "#mission", title: "Mission and values", copy: "The mission, the 2027 vision, and the core values." },
  { href: "#leadership", title: "Leadership", copy: "The Chief Medical Director, with the full team on the administration page." },
  { href: "#gallery", title: "Photo gallery", copy: "Photographs published from the hospital site." },
  { href: "/contact", title: "Contact UNTH", copy: "Available 24 hours, Monday to Sunday." },
];

const milestones = [
  ["1960 to 1970", "The hospital began as a standard hospital for Africans, became a General Hospital, and was upgraded to a Specialist Hospital by the East Central State."],
  ["1 February 1974", "The milestones page records the first successful open heart surgery in Sub-Saharan Africa, excluding South Africa."],
  ["23 August 1975", "A total hip transplant was carried out at UNTH."],
  ["1984", "The cardiothoracic centre page says UNTH was named a National Cardiothoracic Centre of Excellence."],
  ["1986", "The milestones page says the Federal Military Government made the hospital a centre of excellence in cardiothoracic surgery."],
  ["19 August 1987", "The first surviving quintuplets by Nigerian parents were delivered in the hospital."],
  ["8 January 1988", "Pygopagus Siamese twins were separated. The hospital says they were the first known pygopagus twins to survive in Africa."],
  ["1989", "UNTH introduced a staff welfare scheme covering mortgages, car loans, and personal loans."],
  ["1991 to 2000", "The hospital was designated a World Health Organisation Centre for Innovation in Medical Education."],
  ["2001 to 2010", "VAMED equipment support, a radiotherapy complex, a biomedical engineering centre, a free cleft clinic with Smile Train, and an oxygen plant able to produce 60 cylinders a day."],
  ["8 January 2007", "Movement to Ituku-Ozalla started. The hospital was officially commissioned in April 2007 by then President Olusegun Obasanjo."],
  ["2008 and 2009", "A pain and palliative care clinic opened. Laparoscopic surgery started on 5 May 2009. In 2009 UNTH was named, with five other teaching hospitals, as a centre for stem cell transplantation in Nigeria."],
];

const achievements = [
  ["Water", "The milestones page says the hospital was the first in Nigeria to source its own water through a hydrant, then producing seven hundred cubic litres a day."],
  ["Computerisation", "Service areas were networked, staff received ICT training, and broadband was distributed across the hospital."],
  ["Virology", "Virology clinics and laboratories handle HIV and related ailments, with support from PEPFAR."],
  ["Micronutrient laboratory", "The laboratory assesses patients with thyroid and zinc problems."],
  ["Oncology and radiotherapy", "The oncology centre is multidisciplinary, with a pain and palliative unit. The radiotherapy centre is described as one of the best in Nigeria."],
  ["Neurosurgery", "The neurosurgical unit handles neurological procedures and associated cases."],
];

export default function AboutPage() {
  return (
    <main className="site-shell">
      <section className="page-hero">
        <div>
          <p className="kicker">About UNTH</p>
          <h1>A long road to Ituku-Ozalla.</h1>
          <p className="lead">
            The hospital has come a long way. The about pages follow the hospital listing: history, milestones, leadership, gallery, news, and contact.
          </p>
        </div>
        <div className="page-hero-photo">
          <Image src="/photos/campus.jpg" alt="Aerial view of the UNTH entrance at Ituku-Ozalla" fill sizes="42vw" priority />
        </div>
      </section>

      <section className="about-index">
        {aboutLinks.map((item) => (
          <Link key={item.title} href={item.href} className="soft-card">
            <h2 style={{ margin: 0, fontSize: 26 }}>{item.title}</h2>
            <p className="muted" style={{ margin: "10px 0 0" }}>{item.copy}</p>
          </Link>
        ))}
      </section>

      <section className="soft-card" id="history">
        <p className="kicker">UNTH History</p>
        <h2 style={{ margin: "10px 0 0", fontSize: "clamp(30px, 4vw, 44px)" }}>The University of Nigeria Teaching Hospital has come a long way.</h2>
        <p className="muted">
          The hospital was launched early in the 20th century as a healthcare centre for Africans built by the colonial administrators. It became a General Hospital after independence in 1960.
        </p>
        <p className="muted">
          After the civil war, the East Central State transformed it into a Specialist Hospital from 1 July 1970. At that time the hospital had 50 doctors, 10 wards, 300 beds, a chest bay of 60 beds, and about 350 nurses.
        </p>
        <p className="muted">
          By decree number 23 of 1974, the Federal Military Government took over the hospital and left management with the Council of the University of Nigeria, Nsukka. UNTH became independent in July 1976 with an autonomous Management Board.
        </p>
        <p className="muted">
          The permanent site at Ituku-Ozalla sits on the Enugu-Port Harcourt Expressway, 21 kilometres from Enugu. Clinical services moved there on 8 January 2007. The hospital site covers about 200 acres, and the whole parcel is about 306 hectares.
        </p>
        <p className="muted">
          There are 41 main departments and three outposts: Obukpa near Nsukka, Abagana in Njikoka, Anambra State, and Isuochi in Abia State. Community services extend across the South East and to other states.
        </p>
        <div style={{ marginTop: 18 }}>
          <FilmFrame title={films.story.title} youtubeId={films.story.id} />
        </div>
      </section>

      <section className="section" id="milestones">
        <h2 style={{ fontSize: "clamp(34px, 4vw, 48px)", color: "white", margin: 0 }}>Milestones in our development</h2>
        <div className="stack" style={{ marginTop: 16 }}>
          {milestones.map(([year, copy]) => (
            <Reveal key={year}>
              <article className="soft-card" style={{ display: "grid", gap: 8, gridTemplateColumns: "minmax(120px, 180px) 1fr" }}>
                <p className="display" style={{ margin: 0, color: "var(--green)", fontSize: 22 }}>{year}</p>
                <p className="muted" style={{ margin: 0 }}>{copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {achievements.map(([title, copy]) => (
          <article key={title} className="soft-card">
            <h3 style={{ margin: 0, fontSize: 24 }}>{title}</h3>
            <p className="muted" style={{ margin: "10px 0 0" }}>{copy}</p>
          </article>
        ))}
      </section>

      <section className="section" id="mission" style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
        <Reveal>
          <article className="soft-card">
            <h2 style={{ fontSize: "clamp(30px, 4vw, 42px)", margin: 0 }}>Mission, vision, and core values.</h2>
            <p className="muted" id="vision" style={{ marginTop: 16 }}>
              Mission: we provide quality training, research and specialist healthcare for our clients in a friendly environment with excellence in cardiothoracic services.
            </p>
            <p className="muted">
              Vision: to be the best destination for specialized healthcare, training and research in West Africa by 2027.
            </p>
          </article>
        </Reveal>
        <Reveal>
          <div className="soft-card" id="values">
            <p className="kicker">Core values</p>
            <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {values.map((value) => (
                <li key={value} style={{ background: "var(--mist)", borderRadius: 16, padding: "12px 14px", fontSize: 14 }}>
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="soft-card" id="leadership">
        <p className="kicker">Leadership</p>
        <h2 style={{ margin: "10px 0 0", fontSize: "clamp(30px, 4vw, 42px)" }}>Prof. Obinna Onodugo is the Chief Medical Director.</h2>
        <p className="muted">
          The hospital leadership pages name the management team, the heads of department, and the administration units. Those names sit on the administration page.
        </p>
        <Link href="/administration" className="cta-pill dark" style={{ marginTop: 8 }}>
          Open administration
          <span aria-hidden>↗</span>
        </Link>
      </section>

      <section className="section" id="gallery">
        <h2 style={{ fontSize: "clamp(32px, 4vw, 46px)", color: "white", margin: 0 }}>Photo gallery</h2>
        <div className="gallery-grid" style={{ marginTop: 16 }}>
          {gallery.map((shot) => (
            <figure key={shot.src} className="gallery-shot">
              <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 1119px) 100vw, 360px" />
              <span>{shot.label}</span>
            </figure>
          ))}
        </div>
      </section>

      <section className="section" style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", paddingBottom: 12 }}>
        {[
          ["Permanent site", "Ituku-Ozalla, 21 kilometres from Enugu, on the Enugu-Port Harcourt Expressway."],
          ["Reach", "41 main departments and three outposts at Obukpa, Abagana, and Isuochi."],
          ["Contact", `Available 24 hours. Call ${hospital.phoneDisplay}.`],
        ].map(([title, copy]) => (
          <article key={title} className="soft-card" style={{ background: "var(--green-deep)", color: "white" }}>
            <h3 style={{ margin: 0, fontSize: 26 }}>{title}</h3>
            <p style={{ margin: "12px 0 0", color: "rgba(255,255,255,0.78)", lineHeight: 1.6 }}>{copy}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
