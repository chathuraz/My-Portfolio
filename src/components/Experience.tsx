'use client'

import { useEffect, useRef } from 'react'
import { roles } from '@/data/content'
import { gsap, MOTION } from '@/lib/motion'

export default function Experience() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const mm = gsap.matchMedia(root.current!)
    mm.add(MOTION, () => {
      // Each sheet lands slightly crooked, then the next one covers it.
      gsap.utils.toArray<HTMLElement>('.sheet').forEach((sheet, i) => {
        gsap.from(sheet, {
          rotation: i % 2 ? -7 : 7,
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: sheet.parentElement, start: 'top bottom', end: 'top 25%', scrub: true },
        })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} id="experience" className="experience">
      <h2>From intern to associate at 7Needle</h2>
      <div className="roles">
        {roles.map((r, i) => (
          <div key={r.title} className="role">
            <article className={`sheet tone-${i ? 'cobalt' : 'vermilion'}`}>
              <header>
                <h3>{r.title}</h3>
                <p>{r.when}</p>
              </header>
              <ul>
                {r.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
