import { draftMode } from "next/headers"
import LivePreviewListener from "@/components/live-preview-listener"

// Shown to editors in draft mode, so a preview is never mistaken for the live site.
export default async function PreviewBanner() {
  const { isEnabled } = await draftMode()
  if (!isEnabled) return null
  return (
    <>
      <LivePreviewListener />
      <div
        role="status"
        className="fixed bottom-4 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3 rounded-full bg-[#142118] px-5 py-2.5 text-xs font-semibold text-[#faf7f0] shadow-xl"
      >
        <span>Preview: showing unpublished changes</span>
        <form action="/next/exit-preview" method="post">
          <button type="submit" className="rounded-full bg-[#f6ce40] px-3 py-1 font-bold text-[#142118] hover:bg-[#e5bf32]">
            Exit preview
          </button>
        </form>
      </div>
    </>
  )
}
