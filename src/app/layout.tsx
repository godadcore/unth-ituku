import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { ParticleField } from "@/components/particle-field";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: {
    default: "UNTH Ituku-Ozalla | Website concept",
    template: "%s | UNTH Ituku-Ozalla",
  },
  description:
    "Website concept for the University of Nigeria Teaching Hospital, Ituku-Ozalla, Enugu. Service to humanity.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full">
        <ParticleField variant="ambient" className="ambient-particles" />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
