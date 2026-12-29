'use client'

import { useEffect, useRef } from 'react'
import { skills } from '@/data/content'
import { gsap, MOTION } from '@/lib/motion'

const thin = { '--w': 280 }
const wide = { '--w': 850 }

export default function Toolkit() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const mm = gsap.matchMedia(root.current!)
    mm.add(MOTION, () => {
      // Letters gain weight as a row crosses the middle of the screen.
      gsap.utils.toArray<HTMLElement>('.skill-items').forEach((row) => {
        gsap
          .timeline({ defaults: { ease: 'sine.inOut' }, scrollTrigger: { trigger: row, start: 'top 95%', end: 'bottom 5%', scrub: true } })
          .fromTo(row, thin, wide)
          .to(row, thin)
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} id="toolkit" className="toolkit">
      <h2>What I work with</h2>
      <dl>
        {skills.map((s) => (
          <div key={s.label} className="skill">
            <dt>{s.label}</dt>
            <dd className="skill-items">
              {s.items.map((i, n) => (
                <span key={i} className="skill-item" data-text={i + (n < s.items.length - 1 ? ',' : '')}>
                  <span>{i}{n < s.items.length - 1 ? ',' : ''}</span>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
