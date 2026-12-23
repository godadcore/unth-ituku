"use client";

import { createContext, useContext, type ReactNode } from "react";
import { fallbackContent, type SiteContent } from "@/lib/content";

const ContentContext = createContext<SiteContent>(fallbackContent);

export function ContentProvider({ content, children }: { content: SiteContent; children: ReactNode }) {
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(ContentContext);
}
