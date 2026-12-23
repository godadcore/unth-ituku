"use client";

import Image from "next/image";
import { useState } from "react";
import { useSiteContent } from "@/components/content-provider";
import { ArrowMark } from "@/components/arrow-mark";

const reasons = [
  {
    id: "emergency",
    label: "Emergency",
    image: "/photos/ambulance.jpg",
    alt: "UNTH staff standing with a hospital ambulance",
    step: "Call 0703 132 2008. Emergency service is open 24 hours, Monday to Sunday.",
    note: "The hospital states that emergency treatment is not free.",
  },
  {
    id: "outpatient",
    label: "Outpatient clinic",
    image: "/photos/clinicians.jpg",
    alt: "UNTH clinicians in a hospital corridor",
    step: "Come for a general outpatient or specialist clinic. Bring your records, and arrive on time.",
    note: "The general outpatient department is one of the published hospital departments.",
  },
  {
    id: "training",
    label: "Training enquiry",
    image: "/photos/training.jpg",
    alt: "A trainee during UNTH internship preparation",
    step: "Read the school page for the programme you want. Several pages publish when applications open.",
    note: "The hospital publishes nine schools and programmes on its training pages.",
  },
];

export function VisitPlanner() {
  const { hospital } = useSiteContent();
  const [reason, setReason] = useState(reasons[0].id);
  const current = reasons.find((item) => item.id === reason) ?? reasons[0];

  return (
    <section className="board-card planner">
      <div className="planner-intro">
        <p className="kicker">Visit guide</p>
        <h2>Plan the visit you need.</h2>
        <p>This guide uses only what the hospital already publishes. It does not book a clinic slot or estimate a fee.</p>
      </div>
      <div className="planner-grid">
        <div className="planner-choices">
          <p className="planner-label">01. Choose a reason</p>
          {reasons.map((item) => (
            <button
              key={item.id}
              type="button"
              className={reason === item.id ? "is-active" : ""}
              onClick={() => setReason(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="planner-photo">
          <Image src={current.image} alt={current.alt} fill sizes="40vw" />
        </div>
        <div className="planner-result">
          <p className="planner-label">Published next step</p>
          <article>
            <h3>{current.label}</h3>
            <p>{current.step}</p>
          </article>
          <article>
            <p>{current.note}</p>
          </article>
          <a href={hospital.phoneHref} className="cta-pill dark">
            Call {hospital.phoneDisplay}
            <span aria-hidden><ArrowMark /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
