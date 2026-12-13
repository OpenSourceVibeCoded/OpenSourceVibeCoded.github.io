"use client"

import { useState } from "react"

export function CopyButton({ value, label, copiedLabel }: { value: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard blocked – the command is still selectable */
    }
  }

  return (
    <button type="button" className="btn btn-ghost btn-sm copy-btn" onClick={copy}>
      {copied ? copiedLabel : label}
    </button>
  )
}
