"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useSiteContent } from "@/components/content-provider";

const photos = [
  { src: "/photos/gate.jpg", alt: "UNTH entrance at Ituku-Ozalla" },
  { src: "/photos/clinicians.jpg", alt: "UNTH clinicians in a hospital corridor" },
  { src: "/photos/theatre.jpg", alt: "Cardiothoracic procedure room at UNTH" },
  { src: "/photos/training.jpg", alt: "A trainee working during UNTH internship preparation" },
];

export function CarePath() {
  const { careSteps } = useSiteContent();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-care-step]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = Number((visible.target as HTMLElement).dataset.careStep);
        if (!Number.isNaN(index)) setActive(index);
      },
      { threshold: [0.45, 0.7] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const current = photos[active] ?? photos[0];

  return (
    <section className="board section care">
      <div className="care-sticky">
        <p className="kicker">The visit</p>
        <h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", margin: "12px 0 0" }}>
          Every visit starts with a clear next step.
        </h2>
        <p className="care-index">{careSteps[active]?.step}</p>
        <p style={{ margin: "10px 0 0", fontSize: 22 }}>{careSteps[active]?.title}</p>
        <div className="care-art">
          <Image src={current.src} alt={current.alt} fill sizes="320px" />
        </div>
      </div>
      <div className="care-list">
        {careSteps.map((item, index) => (
          <article
            key={item.step}
            data-care-step={index}
            className={`care-card ${active === index ? "is-active" : ""}`}
          >
            <p className="kicker">{item.step}</p>
            <h3>{item.title}</h3>
            <p className="muted" style={{ margin: 0 }}>
              {item.copy}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
