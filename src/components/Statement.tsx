'use client'

import { useEffect, useRef } from 'react'
import { profile } from '@/data/content'
import { gsap, MOTION } from '@/lib/motion'

export default function Statement() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia(root.current!)
    mm.add(MOTION, () => {
      gsap.fromTo(
        '.word',
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: { trigger: '.statement-text', start: 'top 78%', end: 'bottom 45%', scrub: true },
        },
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} id="about" className="statement" data-orbit>
      <div className="statement-inner">
        <h2 className="statement-text" aria-label={profile.statement}>
          {profile.statement.split(' ').map((w, i) => (
            <span key={i} aria-hidden="true">
              <span className="word">{w}</span>{' '}
            </span>
          ))}
        </h2>
        <p className="statement-note">
          I’ve been at 7Needle since November 2025, working remotely with teammates and clients from
          the first requirements call to the last revision. The screens going round are from those projects.
        </p>
      </div>
    </section>
  )
}
