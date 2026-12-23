"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { RailArrow } from "@/components/rail-arrow";
import { useSiteContent } from "@/components/content-provider";
import type { NewsItem } from "@/lib/content";

function storiesFrom(news: NewsItem[]) {
  return [
  {
    tab: "Campus",
    title: "The permanent site at Ituku-Ozalla.",
    copy: "Clinical services moved to the permanent site on 8 January 2007. The hospital sits on the Enugu-Port Harcourt Expressway, 21 kilometres from Enugu.",
    points: ["Permanent site opened for clinical service in 2007.", "41 departments are published for the hospital.", "Three outposts are named at Obukpa, Abagana, and Isuochi."],
    left: "/photos/gate.jpg",
    leftAlt: "Entrance gates of UNTH Ituku-Ozalla",
    right: "/photos/campus.jpg",
    rightAlt: "Aerial view of the UNTH entrance at Ituku-Ozalla",
    caption: "The entrance and the campus, both published by the hospital.",
  },
  {
    tab: "Cardiothoracic",
    title: "Heart and chest care, taught here.",
    copy: "In 1974 the first open heart surgery in Nigeria was performed at UNTH. In 1984 the hospital was named a National Cardiothoracic Centre of Excellence.",
    points: ["The cardiothoracic unit has functioned since the sixties.", "Published service areas include surgery, cardiology, and intensive care.", "The centre remains part of the teaching hospital."],
    left: "/photos/theatre.jpg",
    leftAlt: "Cardiothoracic procedure room at UNTH",
    right: "/photos/cardio-team.jpg",
    rightAlt: "Staff of the UNTH cardiothoracic centre",
    caption: "A procedure room and the centre staff, from the hospital's own pages.",
  },
  {
    tab: "Wards",
    title: "Specialist care across the site.",
    copy: "The hospital provides care, trains health workers, and conducts research. Patients may be seen with supervised trainees, and a refusal of trainee care is respected.",
    points: ["More than 500 beds are published for the hospital.", "Emergency service is open 24 hours.", "The Chief Medical Director is Prof. Obinna Onodugo."],
    left: "/photos/wards.jpg",
    leftAlt: "Aerial view of UNTH ward blocks at Ituku-Ozalla",
    right: "/photos/clinicians.jpg",
    rightAlt: "UNTH clinicians in a hospital corridor",
    caption: "Ward blocks and clinicians photographed at Ituku-Ozalla.",
  },
  {
    tab: "Hospital news",
    title: news[0]?.title || "Hospital news",
    copy: news[0]?.copy || "",
    points: [news[1]?.title, news[2]?.title, news[3]?.title].filter((item): item is string => Boolean(item)),
    left: "/photos/training.jpg",
    leftAlt: "A trainee during UNTH internship preparation",
    right: "/photos/staff.jpg",
    rightAlt: "UNTH nurses reviewing a patient folder",
    caption: "Training and ward photographs that sit beside the published news.",
    href: news[0]?.href,
  },
  ];
}

export function StoryBoard() {
  const { news } = useSiteContent();
  const stories = storiesFrom(news);
  const [index, setIndex] = useState(0);
  const [split, setSplit] = useState(52);
  const [canDrag, setCanDrag] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const story = stories[index];

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1120px)");
    const sync = () => setCanDrag(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  function move(clientX: number) {
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    const next = ((clientX - box.left) / box.width) * 100;
    setSplit(Math.min(88, Math.max(12, next)));
  }

  function shift(direction: -1 | 1) {
    setSplit((value) => Math.min(88, Math.max(12, value + direction * 12)));
  }

  return (
    <section className="board-card story-board">
      <div className="section-head">
        <p className="kicker">From the hospital</p>
        <h2>Published places. Published news.</h2>
        <p>These notes use photographs and facts the hospital has already published. They are not patient testimonials.</p>
      </div>
      <div className="story-tabs" role="tablist" aria-label="Hospital notes">
        {stories.map((item, itemIndex) => (
          <button
            key={item.tab}
            type="button"
            role="tab"
            aria-selected={itemIndex === index}
            className={itemIndex === index ? "is-active" : ""}
            onClick={() => setIndex(itemIndex)}
          >
            {item.tab}
          </button>
        ))}
      </div>
      <div className="story-grid">
        <div>
          <h3>{story.title}</h3>
          <p className="muted">{story.copy}</p>
          <p className="story-kicker">On the record</p>
          <ul>
            {story.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {story.href ? (
            <a href={story.href} className="text-link">
              Read the hospital notice
            </a>
          ) : null}
        </div>
        <div
          ref={frame}
          className={`story-compare ${canDrag ? "" : "is-static"}`}
          style={{ ["--split" as string]: `${split}` }}
          onPointerDown={(event) => {
            if (!canDrag) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            move(event.clientX);
          }}
          onPointerMove={(event) => {
            if (!canDrag) return;
            if (event.currentTarget.hasPointerCapture(event.pointerId)) move(event.clientX);
          }}
        >
          <Image src={story.right} alt={story.rightAlt} fill sizes="40vw" />
          <div className="story-compare-left" style={{ width: `${split}%` }}>
            <div className="story-compare-left-frame" style={{ width: `${10000 / split}%` }}>
              <Image src={story.left} alt={story.leftAlt} fill sizes="40vw" />
            </div>
          </div>
          {canDrag ? (
            <span className="story-handle" style={{ left: `${split}%` }} aria-hidden />
          ) : null}
        </div>
        <div className="story-side">
          <div className="story-side-photo">
            <Image src={story.right} alt={story.rightAlt} fill sizes="280px" />
          </div>
          <p>{story.caption}</p>
          <div className="story-shift">
            <RailArrow direction="left" label="Show more of the first photograph" onClick={() => shift(1)} />
            <RailArrow direction="right" label="Show more of the second photograph" onClick={() => shift(-1)} />
          </div>
        </div>
      </div>
      <div className="rail-controls story-controls">
        <RailArrow
          direction="left"
          label="Previous note"
          onClick={() => setIndex((value) => (value + stories.length - 1) % stories.length)}
        />
        <span>
          {String(index + 1).padStart(2, "0")} / {String(stories.length).padStart(2, "0")}
        </span>
        <RailArrow
          direction="right"
          label="Next note"
          onClick={() => setIndex((value) => (value + 1) % stories.length)}
        />
      </div>
    </section>
  );
}
