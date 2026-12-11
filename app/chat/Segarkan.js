'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Segarkan() {
  const router = useRouter()
  useEffect(() => {
    const t = setInterval(() => {
      if (!document.hidden) router.refresh()
    }, 5000)
    return () => clearInterval(t)
  }, [router])
  return null
}
