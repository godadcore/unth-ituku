import type { Metadata } from "next";
import Image from "next/image";
import { news } from "@/lib/content";

export const metadata: Metadata = {
  title: "News and events",
  description: "News and events published by the University of Nigeria Teaching Hospital.",
};

export default function NewsPage() {
  return (
    <main className="site-shell">
      <section className="page-hero">
        <div>
          <p className="kicker">News and events</p>
          <h1>What the hospital has published.</h1>
          <p className="lead">These notes follow the hospital news and events page. Each item opens the original notice.</p>
        </div>
        <div className="page-hero-photo">
          <Image src="/photos/gate.jpg" alt="Entrance gates of UNTH Ituku-Ozalla" fill sizes="42vw" priority />
        </div>
      </section>
      <section className="news-list" style={{ marginTop: 14 }}>
        {news.map((item, index) => (
          <article key={item.title} className="news-card" style={{ gridTemplateColumns: "72px 1fr" }}>
            <strong>{String(index + 1).padStart(2, "0")}</strong>
            <div>
              <p className="kicker">{item.date}</p>
              <h2 style={{ margin: "8px 0", fontSize: 32 }}>{item.title}</h2>
              <p className="muted" style={{ margin: 0, maxWidth: "70ch" }}>{item.copy}</p>
              <a href={item.href} style={{ display: "inline-flex", marginTop: 12, color: "var(--green)", fontWeight: 650, textDecoration: "none" }}>
                Read on the hospital site
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
