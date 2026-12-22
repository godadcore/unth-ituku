"use client";

import Image from "next/image";
import { useState } from "react";

const people = [
  {
    image: "/photos/clinicians.jpg",
    alt: "UNTH clinicians in a hospital corridor",
    label: "Clinical team",
    copy: "Doctors and nurses photographed together at Ituku-Ozalla.",
  },
  {
    image: "/photos/cardio-team.jpg",
    alt: "Staff of the UNTH cardiothoracic centre",
    label: "Cardiothoracic centre",
    copy: "Staff photographed in the cardiothoracic centre.",
  },
  {
    image: "/photos/staff.jpg",
    alt: "UNTH nurses reviewing a patient folder",
    label: "Nursing",
    copy: "Nurses reviewing a folder on the hospital site.",
  },
  {
    image: "/photos/training.jpg",
    alt: "A trainee during UNTH internship preparation",
    label: "Internship preparation",
    copy: "A candidate working during the published internship test.",
  },
  {
    image: "/photos/ambulance.jpg",
    alt: "UNTH staff standing with a hospital ambulance",
    label: "Emergency staff",
    copy: "Hospital staff with the published ambulance service.",
  },
];

export function PeopleRail() {
  const [index, setIndex] = useState(0);
  const visible = [0, 1, 2].map((offset) => people[(index + offset) % people.length]);

  return (
    <div className="people-stage">
      <div className="people-rail">
        {visible.map((person) => (
          <article key={person.label} className="person-card">
            <span className="person-chip">{person.label}</span>
            <div className="person-photo">
              <Image src={person.image} alt={person.alt} fill sizes="280px" />
            </div>
            <h3>{person.label}</h3>
            <p>{person.copy}</p>
          </article>
        ))}
      </div>
      <div className="rail-controls">
        <button type="button" onClick={() => setIndex((value) => (value + people.length - 1) % people.length)} aria-label="Previous photographs">
          ←
        </button>
        <span>
          {String(index + 1).padStart(2, "0")} / {String(people.length).padStart(2, "0")}
        </span>
        <button type="button" onClick={() => setIndex((value) => (value + 1) % people.length)} aria-label="Next photographs">
          →
        </button>
      </div>
    </div>
  );
}
