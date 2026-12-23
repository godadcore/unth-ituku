"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SiteChrome } from "@/components/site-chrome";
import { SiteFooter } from "@/components/site-footer";

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/studio")) return children;

  return (
    <div className="board-canvas">
      <SiteChrome>
        {children}
        <SiteFooter />
      </SiteChrome>
    </div>
  );
}
