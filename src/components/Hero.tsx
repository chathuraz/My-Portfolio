'use client'

import { useEffect, useRef } from 'react'
import { profile } from '@/data/content'
import { drag, gsap, MOTION } from '@/lib/motion'

function Letters({ word }: { word: string }) {
  return (
    <span aria-hidden="true" className="letters">
      {word.split('').map((c, i) => (
        <span key={i} className="letter">{c}</span>
      ))}
    </span>
  )
}

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current!
    const letters = gsap.utils.toArray<HTMLElement>('.letter', el)
    const mm = gsap.matchMedia(el)

    mm.add(MOTION, () => {
      // Letters share the line's width: the ones near the cursor stretch, the rest give way.
      const REST = 76
      const near = letters.map(() => 0)
      const base = { width: 62 }
      const lines = gsap.utils.toArray<HTMLElement>('.letters', el).map((line) =>
        letters.map((l, i) => (line.contains(l) ? i : -1)).filter((i) => i >= 0),
      )
      const render = () =>
        lines.forEach((ids) => {
          const share = ids.reduce((sum, i) => sum + near[i], 0) / ids.length
          ids.forEach((i) => {
            const w = gsap.utils.clamp(62, 125, base.width + near[i] - share * 1.1)
            letters[i].style.fontStretch = `${w.toFixed(1)}%`
          })
        })

      gsap.from(letters, { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: 0.045, delay: 0.1 })
      gsap.to(base, { width: REST, duration: 1.6, ease: 'expo.out', delay: 0.35 })
      gsap.from('.hero-foot > *', { y: 24, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, delay: 0.6 })

      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        })
        .to('.name-first', { xPercent: -30 }, 0)
        .to('.name-last', { xPercent: 30 }, 0)

      let pointer: { x: number; y: number } | null = null
      const move = (e: PointerEvent) => {
        if (e.pointerType === 'mouse') pointer = { x: e.clientX, y: e.clientY }
      }
      const leave = () => (pointer = null)
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)

      let onScreen = true
      const io = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting))
      io.observe(el)
      const tick = () => {
        if (!onScreen) return
        const boxes = pointer ? letters.map((l) => l.getBoundingClientRect()) : null
        near.forEach((n, i) => {
          let target = 0
          if (pointer && boxes) {
            const b = boxes[i]
            const d = Math.hypot(pointer.x - (b.left + b.width / 2), (pointer.y - (b.top + b.height / 2)) * 0.7)
            target = 58 * Math.max(0, 1 - d / (window.innerWidth * 0.17))
          }
          near[i] = n + (target - n) * 0.12
        })
        render()
      }
      gsap.ticker.add(tick)
      return () => {
        gsap.ticker.remove(tick)
        io.disconnect()
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
        letters.forEach((l) => (l.style.fontStretch = ''))
      }
    })

    // Drag anywhere in the hero to spin the ring.
    let last: { x: number; t: number } | null = null
    const down = (e: PointerEvent) => {
      if ((e.target as Element).closest('a, button')) return
      last = { x: e.clientX, t: e.timeStamp }
      el.dataset.dragging = 'true'
    }
    const move = (e: PointerEvent) => {
      if (!last) return
      const dx = (e.clientX - last.x) * 0.008
      const dt = Math.max(0.008, (e.timeStamp - last.t) / 1000)
      drag.angle += dx
      drag.velocity = gsap.utils.clamp(-9, 9, dx / dt)
      last = { x: e.clientX, t: e.timeStamp }
    }
    const up = () => {
      last = null
      delete el.dataset.dragging
    }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)

    return () => {
      mm.revert()
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <section ref={root} id="top" className="hero" data-orbit>
      <h1 aria-label={`${profile.first} ${profile.last}`}>
        <span className="name-first"><Letters word={profile.first} /></span>
        <span className="name-last"><Letters word={profile.last} /></span>
      </h1>
      <div className="hero-foot">
        <p>
          Laravel developer building web apps and 3D campaigns.
          <br />
          Based in Sri Lanka (UTC+5:30), open to remote work.
        </p>
        <div className="actions">
          <a className="btn btn-main" href="#work">See my work</a>
          <a className="btn" href={profile.cv} target="_blank" rel="noopener">View CV</a>
        </div>
        <p className="hint">Drag to spin</p>
      </div>
    </section>
  )
}
