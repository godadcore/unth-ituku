"use client";

import { useState } from "react";
import { hospital } from "@/lib/content";

const reasons = [
  {
    id: "emergency",
    label: "Emergency",
    result: "Emergency service is open 24 hours, Monday to Sunday. Call 0703 132 2008. The hospital states that emergency treatment is not free.",
  },
  {
    id: "outpatient",
    label: "Outpatient clinic",
    result: "Come for a general outpatient or specialist clinic. Bring your records, and arrive on time for the agreed clinic.",
  },
  {
    id: "training",
    label: "Training enquiry",
    result: "The hospital publishes nine schools and programmes. Several pages state when applications open and how long the programme runs.",
  },
];

export function VisitPlanner() {
  const [reason, setReason] = useState(reasons[0].id);
  const current = reasons.find((item) => item.id === reason) ?? reasons[0];

  return (
    <section className="planner">
      <div className="planner-intro">
        <p className="kicker">Before you come</p>
        <h2>Choose the visit you need.</h2>
        <p>This guide uses only what the hospital already publishes. It does not book a clinic slot or estimate a fee.</p>
      </div>
      <div className="planner-grid">
        <div className="planner-choices">
          {reasons.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={reason === item.id ? "is-active" : ""}
              onClick={() => setReason(item.id)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </button>
          ))}
        </div>
        <div className="planner-result">
          <p className="kicker">Published next step</p>
          <h3>{current.label}</h3>
          <p>{current.result}</p>
          <a href={hospital.phoneHref} className="cta-pill dark">
            Call {hospital.phoneDisplay}
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
