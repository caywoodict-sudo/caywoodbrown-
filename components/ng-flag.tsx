import React from "react"

export function NgFlag({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      role="img"
      aria-label="Nigeria"
      className={`inline-block align-[-0.1em] h-[0.72em] w-[1.08em] rounded-[2px] shadow-sm shrink-0 ${className}`}
    >
      <rect width="8" height="16" x="0" y="0" fill="#008751" />
      <rect width="8" height="16" x="8" y="0" fill="#FFFFFF" />
      <rect width="8" height="16" x="16" y="0" fill="#008751" />
    </svg>
  )
}

export function TextWithNgFlag({ text }: { text: string }) {
  if (!text.includes("\u{1F1F3}\u{1F1EC}")) {
    return <>{text}</>
  }
  const parts = text.split("\u{1F1F3}\u{1F1EC}")
  return (
    <>
      {parts.map((part, idx) => (
        <React.Fragment key={idx}>
          {part}
          {idx < parts.length - 1 && <NgFlag className="mx-1" />}
        </React.Fragment>
      ))}
    </>
  )
}
