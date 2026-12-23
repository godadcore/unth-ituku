import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import { ContentProvider } from "@/components/content-provider";
import { SiteFrame } from "@/components/site-frame";
import { SkipLink } from "@/components/skip-link";
import { getSiteContent } from "@/lib/cms";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: "UNTH Ituku-Ozalla | Website concept",
    template: "%s | UNTH Ituku-Ozalla",
  },
  description:
    "Website concept for the University of Nigeria Teaching Hospital, Ituku-Ozalla, Enugu. Service to humanity.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await getSiteContent();

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full">
        <ContentProvider content={content}>
          <SkipLink />
          <Suspense fallback={null}>
            <SiteFrame>{children}</SiteFrame>
          </Suspense>
        </ContentProvider>
      </body>
    </html>
  );
}
