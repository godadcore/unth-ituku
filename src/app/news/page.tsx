import type { Metadata } from "next";
import Image from "next/image";
import { getSiteContent } from "@/lib/cms";

export const metadata: Metadata = {
  title: "News and events",
  description: "News and events published by the University of Nigeria Teaching Hospital.",
};

export default async function NewsPage() {
  const { news } = await getSiteContent();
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
          <article key={item.title} className="news-card">
            <strong>{String(index + 1).padStart(2, "0")}</strong>
            <div>
              <p className="kicker">{item.date}</p>
              <h2>{item.title}</h2>
              <p className="muted">{item.copy}</p>
              <a href={item.href}>Read on the hospital site</a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
