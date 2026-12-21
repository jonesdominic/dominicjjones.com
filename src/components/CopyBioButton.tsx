'use client'

import { useState } from 'react'

async function writeBio(value: string) {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    try {
      const area = document.createElement('textarea')
      area.value = value
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.focus()
      area.select()
      const copied = document.execCommand('copy')
      area.remove()
      return copied
    } catch {
      return false
    }
  }
}

export function CopyBioButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)

  async function onCopy() {
    const copied = await writeBio(text)
    if (!copied) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-live="polite"
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className="inline-flex min-h-12 shrink-0 items-center font-semibold underline decoration-[var(--color-orange)] underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)]"
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}
