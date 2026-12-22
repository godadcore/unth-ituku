"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/content";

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
  const [active, setActive] = useState(2);
  const featured = services.slice(0, 5);

  return (
    <div className="service-rail">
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
            {open ? <span className="service-arrow" aria-hidden>↗</span> : null}
          </Link>
        );
      })}
    </div>
  );
}
