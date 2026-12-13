"use client"

import { useState } from "react"
import { submitCommentAction } from "@/app/actions/submit-comment"

type Props = { relationType: "posts" | "events" | "programs"; relationId: number }

export default function CommentForm({ relationType, relationId }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setStatus("sending")
    setError("")
    const result = await submitCommentAction({
      authorName: String(form.get("authorName") ?? ""),
      authorEmail: String(form.get("authorEmail") ?? ""),
      content: String(form.get("content") ?? ""),
      website: String(form.get("website") ?? ""),
      relationType,
      relationId,
    })
    if (result.success) {
      setStatus("sent")
      setMessage(result.message)
    } else {
      setStatus("idle")
      setError(result.error)
    }
  }

  if (status === "sent") {
    return <p role="status" className="rounded-2xl bg-[#c7ed9f]/30 p-5 text-sm text-[#173421]">{message}</p>
  }

  const field =
    "w-full rounded-xl border border-[#00521a]/20 bg-white px-4 py-3 text-sm text-[#173421] focus:border-[#00521a] focus:outline-none focus:ring-2 focus:ring-[#00521a]/20"

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-[#00521a]/10 bg-[#faf7f0] p-6">
      <h3 className="font-serif text-xl text-[#173421]">Leave a comment</h3>
      <p className="text-xs text-[#173421]/60">Comments are reviewed before they appear. Your email is never shown.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-xs font-semibold text-[#173421]">
          <span>Name</span>
          <input name="authorName" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className="space-y-1 text-xs font-semibold text-[#173421]">
          <span>Email</span>
          <input name="authorEmail" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      {/* Honeypot: hidden from people, often filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="block space-y-1 text-xs font-semibold text-[#173421]">
        <span>Comment</span>
        <textarea name="content" required minLength={3} maxLength={3000} rows={5} className={field} />
      </label>
      {error && <p role="alert" className="text-sm text-[#b42318]">{error}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="home-button inline-flex items-center gap-2 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Submit comment"}
      </button>
    </form>
  )
}
