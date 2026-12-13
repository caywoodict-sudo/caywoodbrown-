"use client"

import { RefreshRouteOnSave } from "@payloadcms/live-preview-react"
import { useRouter } from "next/navigation"

// Inside the admin's live-preview pane, re-renders the page whenever the
// editor's draft autosaves.
export default function LivePreviewListener() {
  const router = useRouter()
  const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || (typeof window !== "undefined" ? window.location.origin : "")
  return <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
}
