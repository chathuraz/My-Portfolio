'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, MOTION, ScrollTrigger, scroller } from '@/lib/motion'

export default function SmoothScroll() {
  useEffect(() => {
    // Late fonts change text widths, which moves every trigger.
    document.fonts.ready.then(() => ScrollTrigger.refresh())

    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      const lenis = new Lenis({ lerp: 0.11, anchors: true })
      scroller.lenis = lenis
      lenis.on('scroll', ScrollTrigger.update)
      const raf = (t: number) => lenis.raf(t * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)
      return () => {
        gsap.ticker.remove(raf)
        lenis.destroy()
        scroller.lenis = null
      }
    })
    return () => mm.revert()
  }, [])
  return null
}
