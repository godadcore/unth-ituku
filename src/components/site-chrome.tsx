"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";

function pausePageMedia() {
  document.querySelectorAll("video").forEach((video) => video.pause());
  document.querySelectorAll("iframe").forEach((frame) => {
    frame.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: "pauseVideo", args: "" }),
      "*",
    );
  });
}

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    pausePageMedia();
  }, [pathname]);

  return (
    <>
      {pathname === "/" ? null : (
        <div className="board-card nav-card">
          <SiteHeader />
        </div>
      )}
      {children}
    </>
  );
}
