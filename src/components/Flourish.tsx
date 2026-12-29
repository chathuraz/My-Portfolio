'use client'

import { useEffect } from 'react'
import { gsap, MOTION } from '@/lib/motion'

/** Headings rise into place letter by letter, stretching to full width. */
export default function Flourish() {
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.utils.toArray<HTMLElement>('main h2:not(.statement-text)').forEach((h) => {
        const text = h.textContent ?? ''
        h.setAttribute('aria-label', text)
        h.innerHTML = ''
        text.split(' ').forEach((word, i) => {
          if (i) h.append(' ')
          const w = document.createElement('span')
          w.className = 'h-word'
          w.setAttribute('aria-hidden', 'true')
          for (const c of word) {
            const s = document.createElement('span')
            s.className = 'h-char'
            s.textContent = c
            w.append(s)
          }
          h.append(w)
        })
        gsap.from(h.querySelectorAll('.h-char'), {
          yPercent: 105,
          fontStretch: '62%',
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.022,
          scrollTrigger: { trigger: h, start: 'top 88%' },
        })
      })

      return () => {
        document.querySelectorAll('main h2[aria-label]:not(.statement-text)').forEach((h) => {
          h.textContent = h.getAttribute('aria-label')
          h.removeAttribute('aria-label')
        })
      }
    })
    return () => mm.revert()
  }, [])
  return null
}
