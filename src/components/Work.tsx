'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { work } from '@/data/content'
import { gsap, MOTION, scrollToY, WIDE } from '@/lib/motion'

export default function Work() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current!
    const mm = gsap.matchMedia(el)

    mm.add({ wide: WIDE, narrow: '(max-width: 899px)', motion: MOTION }, (ctx) => {
      const { wide, motion } = ctx.conditions as { wide: boolean; motion: boolean }
      if (!motion) return
      const track = el.querySelector<HTMLElement>('.track')!
      const panels = gsap.utils.toArray<HTMLElement>('.panel', el)
      const shots = gsap.utils.toArray<HTMLElement>('.shot', el)
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)

      if (!wide) {
        shots.forEach((shot) =>
          gsap.fromTo(shot.querySelector('.shot-inner'), { yPercent: -7 }, {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: { trigger: shot, start: 'top bottom', end: 'bottom top', scrub: true },
          }),
        )
        return
      }

      let speed = 0
      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          pin: true,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (s) => (speed = s.getVelocity()),
        },
      })

      panels.forEach((panel, i) => {
        // The screenshot drifts inside its frame, the title slides against it.
        const range = { trigger: panel, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true }
        gsap.fromTo(shots[i].querySelector('.shot-inner'), { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: range })
        gsap.fromTo(panel.querySelector('h3'), { x: '14vw' }, {
          x: 0,
          ease: 'none',
          scrollTrigger: { trigger: panel, containerAnimation: slide, start: 'left right', end: 'left 12%', scrub: true },
        })
      })

      // Screens lean into the scroll and spring back.
      const lean = { a: 0, v: 0 }
      let onScreen = false
      const io = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting))
      io.observe(el)
      const tick = (_: number, ms: number) => {
        speed *= 0.9
        if (!onScreen) return
        const dt = Math.min(ms / 1000, 0.033)
        const push = gsap.utils.clamp(-9, 9, speed / 300)
        lean.v += (-60 * (lean.a - push) - 7 * lean.v) * dt
        lean.a += lean.v * dt
        shots.forEach((s) => (s.style.transform = `skewX(${(-lean.a).toFixed(3)}deg)`))
      }
      gsap.ticker.add(tick)

      // Tabbing to an off-screen panel scrolls the page to it.
      const focus = (e: FocusEvent) => {
        const target = e.target as Element
        const panel = target.closest<HTMLElement>('.panel')
        el.scrollLeft = 0
        if (!panel || !target.matches(':focus-visible')) return
        const x = panel.offsetLeft + panel.offsetWidth / 2 - window.innerWidth / 2
        scrollToY(slide.scrollTrigger!.start + gsap.utils.clamp(0, distance(), x))
      }
      el.addEventListener('focusin', focus)

      return () => {
        gsap.ticker.remove(tick)
        io.disconnect()
        el.removeEventListener('focusin', focus)
        shots.forEach((s) => (s.style.transform = ''))
      }
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} id="work" className="work">
      <div className="track">
        <div className="work-head">
          <h2>Recent client work</h2>
          <p>Seven projects I built or worked on at 7Needle, a software company in Colombo.</p>
        </div>
        {work.map((w) => (
          <article key={w.title} className={`panel tone-${w.tone}`}>
            <h3>{w.title}</h3>
            <div className="shot">
              <div className="shot-inner">
                <Image src={w.image} alt={w.alt} fill sizes="(min-width: 900px) 58vw, 100vw" />
              </div>
            </div>
            <div className="panel-text">
              <p className="panel-kind">{w.kind}</p>
              <p>{w.text}</p>
              <p className="panel-stack">{w.stack}</p>
              <p className="panel-links">
                {w.live && (
                  <a href={w.live} target="_blank" rel="noopener" aria-label={`Visit the ${w.title} site`}>Visit site</a>
                )}
                {w.study && (
                  <a href={w.study} target="_blank" rel="noopener" aria-label={`Read the ${w.title} case study`}>Case study</a>
                )}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
