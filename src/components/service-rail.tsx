"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { RailArrow } from "@/components/rail-arrow";
import { useSiteContent } from "@/components/content-provider";
import { ArrowMark } from "@/components/arrow-mark";

const art: Record<string, string> = {
  emergency: "/art/emergency.png",
  cardiothoracic: "/art/heart.png",
  ophthalmology: "/art/eye.png",
  paediatrics: "/art/child.png",
  dentistry: "/art/tooth.png",
};

const shortNames: Record<string, string> = {
  emergency: "Emergency",
  cardiothoracic: "Heart centre",
  ophthalmology: "Eye care",
  paediatrics: "Paediatrics",
  dentistry: "Dentistry",
};

export function ServiceRail() {
  const { services } = useSiteContent();
  const [active, setActive] = useState(2);
  const rail = useRef<HTMLDivElement>(null);
  const featured = services.slice(0, 5);

  function move(direction: -1 | 1) {
    const node = rail.current;
    if (!node) return;
    node.scrollBy({ left: direction * Math.min(280, node.clientWidth * 0.8), behavior: "smooth" });
    setActive((value) => (value + direction + featured.length) % featured.length);
  }

  return (
    <div>
      <div className="service-rail" ref={rail}>
        {featured.map((service, index) => {
          const open = active === index;
          return (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className={`service-tile-tall ${open ? "is-open" : ""}`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span className="service-glass">
                <Image src={art[service.slug]} alt="" fill sizes="280px" unoptimized />
              </span>
              <span className="service-tile-copyblock">
                <span className="service-tile-name">{shortNames[service.slug] ?? service.name}</span>
                {open ? (
                  <>
                    <span className="service-tile-copy">{service.summary}</span>
                    <span className="service-tile-more">Open the service</span>
                  </>
                ) : null}
              </span>
              {open ? <span className="service-arrow" aria-hidden><ArrowMark /></span> : null}
            </Link>
          );
        })}
      </div>
      <div className="rail-controls service-controls">
        <RailArrow direction="left" label="Previous service" onClick={() => move(-1)} />
        <RailArrow direction="right" label="Next service" onClick={() => move(1)} />
      </div>
    </div>
  );
}
