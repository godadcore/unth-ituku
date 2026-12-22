"use client";

import Link from "next/link";
import { useState } from "react";
import { ServiceMark } from "@/components/marks";
import { services } from "@/lib/content";

export function ServiceRail() {
  const [active, setActive] = useState(1);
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
            <ServiceMark name={service.slug} />
            <span className="service-tile-name">{service.name}</span>
            {open ? <span className="service-tile-copy">{service.summary}</span> : null}
          </Link>
        );
      })}
    </div>
  );
}
