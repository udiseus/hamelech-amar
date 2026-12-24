'use client'

import { useEffect, useRef, useState } from 'react'

interface CounterProps {
  count: number
  updatedAt: string
  color?: string
}

function formatUpdatedAt(iso: string): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  if (diffMins < 1) return 'עכשיו'
  if (diffMins < 60) return `לפני ${diffMins} דקות`
  const diffHrs = Math.floor(diffMins / 60)
  if (diffHrs < 24) return `לפני ${diffHrs} שעות`
  return d.toLocaleString('he-IL', {
    day: 'numeric', month: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
    timeZone: 'Asia/Jerusalem',
  })
}

export default function Counter({ count, updatedAt, color }: CounterProps) {
  const [displayCount, setDisplayCount] = useState(count)
  const [pop, setPop] = useState(false)
  const prevCount = useRef(count)

  useEffect(() => {
    if (count === prevCount.current) return
    prevCount.current = count
    const start = displayCount
    const end = count
    const duration = 800
    const startTime = performance.now()
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayCount(Math.round(start + (end - start) * eased))
      if (progress < 1) requestAnimationFrame(step)
      else {
        setDisplayCount(end)
        setPop(true)
        setTimeout(() => setPop(false), 400)
      }
    }
    requestAnimationFrame(step)
  }, [count])

  const activeColor = color ?? 'var(--gold)'

  return (
    <section className="card side-box fade-in-up">
      <h2>המונה</h2>
      <p>ברק רביד כתב &ldquo;טראמפ אמר לי&rdquo; כבר</p>
      <div className={pop ? 'count-pop' : ''}>
        <span className="font-title side-number" style={{ color: activeColor }}>{displayCount}</span>
      </div>
      <p className="font-title side-strong">פעמים</p>
      <small>נבדק לאחרונה: {formatUpdatedAt(updatedAt)}</small>
    </section>
  )
}
