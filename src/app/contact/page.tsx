import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { getSiteContent } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the University of Nigeria Teaching Hospital, Ituku-Ozalla.",
};

export default async function ContactPage() {
  const { hospital } = await getSiteContent();
  return (
    <main className="board">
      <section className="board-card consult-card">
        <div className="consult-art consult-art-left">
          <Image src="/art/consult-tooth.png" alt="" width={357} height={776} unoptimized />
        </div>
        <div className="consult-copy">
          <p className="kicker">Contact</p>
          <h1>Reach the hospital directly.</h1>
          <p>
            {hospital.address}. {hospital.road}. Call {hospital.phoneDisplay}, or write to {hospital.email}. Emergency service is open 24 hours.
          </p>
          <ContactForm />
        </div>
        <div className="consult-art consult-art-right">
          <Image src="/art/consult-cross.png" alt="" width={395} height={666} unoptimized />
        </div>
      </section>
    </main>
  );
}
