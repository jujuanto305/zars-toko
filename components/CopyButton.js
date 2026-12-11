'use client'
import { useState } from 'react'

export default function CopyButton({ text }) {
  const [tersalin, setTersalin] = useState(false)

  async function salin() {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setTersalin(true)
      setTimeout(() => setTersalin(false), 2000)
    } catch {}
  }

  return (
    <button type="button" className="secondary" onClick={salin} disabled={!text}>
      {tersalin ? 'Tersalin' : 'Salin Info'}
    </button>
  )
}
