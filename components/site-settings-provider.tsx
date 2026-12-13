"use client"

import { createContext, useContext, type ReactNode } from "react"
import { DEFAULT_SITE_SETTINGS, type SiteSettings } from "@/lib/site-settings"

const SiteSettingsContext = createContext<SiteSettings>(DEFAULT_SITE_SETTINGS)

/** Makes the CMS Site Settings (loaded once in the layout) available to client components. */
export function SiteSettingsProvider({ value, children }: { value: SiteSettings; children: ReactNode }) {
  return <SiteSettingsContext.Provider value={value}>{children}</SiteSettingsContext.Provider>
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext)
}
