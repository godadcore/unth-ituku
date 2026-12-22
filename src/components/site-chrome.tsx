"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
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
