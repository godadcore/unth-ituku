"use client";

import Image from "next/image";
import { useState } from "react";
import { RailArrow } from "@/components/rail-arrow";

const people = [
  {
    label: "Gate",
    image: "/photos/gate.jpg",
    alt: "Entrance gates of UNTH Ituku-Ozalla",
    copy: "The permanent site entrance at Ituku-Ozalla.",
  },
  {
    label: "Campus",
    image: "/photos/campus.jpg",
    alt: "Aerial view of the UNTH entrance at Ituku-Ozalla",
    copy: "The hospital campus, 21 kilometres from Enugu.",
  },
  {
    label: "Wards",
    image: "/photos/wards.jpg",
    alt: "Aerial view of UNTH ward blocks",
    copy: "Ward blocks on the Ituku-Ozalla site.",
  },
  {
    label: "Clinic floor",
    image: "/photos/clinicians.jpg",
    alt: "UNTH clinicians in a hospital corridor",
    copy: "Clinicians on a corridor of the teaching hospital.",
  },
  {
    label: "Heart centre",
    image: "/photos/cardio-team.jpg",
    alt: "Staff of the UNTH cardiothoracic centre",
    copy: "Staff photographed with the cardiothoracic centre.",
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
        <RailArrow
          direction="left"
          label="Previous photographs"
          onClick={() => setIndex((value) => (value + people.length - 1) % people.length)}
        />
        <span>
          {String(index + 1).padStart(2, "0")} / {String(people.length).padStart(2, "0")}
        </span>
        <RailArrow
          direction="right"
          label="Next photographs"
          onClick={() => setIndex((value) => (value + 1) % people.length)}
        />
      </div>
    </div>
  );
}
