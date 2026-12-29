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
      gsap.from(letters, { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.03, delay: 0.1 })
      gsap.from('.hero-text > *', { y: 20, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, delay: 0.5 })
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
      <div className="hero-text">
        <p>
          Laravel developer building web apps and 3D campaigns. Based in Sri Lanka (UTC+5:30), open to
          remote work.
        </p>
        <div className="actions">
          <a className="btn btn-main" href="#work">See my work</a>
          <a className="btn" href={profile.cv} target="_blank" rel="noopener">View CV</a>
        </div>
      </div>
      <p className="hint">Drag to spin</p>
    </section>
  )
}
