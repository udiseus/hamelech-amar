'use client'

import { useEffect, useRef, useState } from 'react'

// collapsed text stops at the last whole word that still leaves room for "… עוד"
export default function LeadText({ text, dir }: { text: string; dir: 'rtl' | 'ltr' }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [cut, setCut] = useState<string | null>() // undefined = not measured, null = fits
  const [open, setOpen] = useState(false)

  const freezeCover = (freeze: boolean) => {
    const cover = ref.current?.closest('.lead')?.querySelector<HTMLElement>('.tweet-cover')
    if (!cover || (freeze && !window.matchMedia('(min-width: 1024px)').matches)) return
    cover.style.height = freeze ? `${cover.offsetHeight}px` : ''
    cover.style.flex = freeze ? 'none' : ''
  }

  useEffect(() => {
    let width = 0
    const fit = () => {
      const p = ref.current
      if (!p) return
      width = window.innerWidth
      const probe = p.cloneNode() as HTMLParagraphElement
      probe.className = 'lead-text'
      probe.style.cssText = `position:absolute;visibility:hidden;width:${p.clientWidth}px`
      p.parentElement!.append(probe)
      const lines = window.matchMedia('(min-width: 1024px)').matches ? 5 : 7
      const max = parseFloat(getComputedStyle(probe).lineHeight) * lines + 1
      const more = Object.assign(document.createElement('button'), { className: 'lead-more', textContent: 'עוד' })
      const words = text.split(/\s+/)
      const fits = (n: number) => {
        probe.textContent = words.slice(0, n).join(' ') + (n < words.length ? '… ' : '')
        if (n < words.length) probe.append(more)
        return probe.offsetHeight <= max
      }
      if (fits(words.length)) setCut(null)
      else {
        let lo = 1, hi = words.length - 1
        while (lo < hi) {
          const mid = Math.ceil((lo + hi) / 2)
          if (fits(mid)) lo = mid
          else hi = mid - 1
        }
        setCut(words.slice(0, lo).join(' '))
      }
      probe.remove()
    }
    // mobile browsers fire resize while scrolling, so only a width change counts
    const onResize = () => {
      if (window.innerWidth === width) return
      setOpen(false)
      freezeCover(false)
      fit()
    }
    fit()
    document.fonts.ready.then(fit)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [text])

  const toggle = () => {
    freezeCover(!open) // the photo keeps its size; only the card grows
    setOpen(!open)
  }

  return (
    <p ref={ref} dir={dir} className={`lead-text ${cut === undefined ? 'line-clamp-[7] lg:line-clamp-5' : ''} ${open ? 'whitespace-pre-line' : ''}`}>
      {open || !cut ? text : `${cut}…`}{' '}
      {cut && (
        <button type="button" className="lead-more" aria-expanded={open} onClick={toggle}>
          {open ? 'סגור' : 'עוד'}
        </button>
      )}
    </p>
  )
}
