import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type Lenis from 'lenis'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

export const MOTION = '(prefers-reduced-motion: no-preference)'
export const WIDE = '(min-width: 900px)'

/** The active smooth scroller, or null when the visitor prefers reduced motion. */
export const scroller: { lenis: Lenis | null } = { lenis: null }

export function scrollToY(y: number) {
  if (scroller.lenis) scroller.lenis.scrollTo(y)
  else window.scrollTo({ top: y })
}

/**
 * Where the ring of screens should be. Scroll timelines write to this and the WebGL
 * loop eases towards it. x and y are fractions of the visible half-width/height.
 */
export const pose = { x: 0, y: 0, radius: 1, open: 0, spin: 0 }

/** Extra rotation from dragging, with momentum. */
export const drag = { angle: 0, velocity: 0 }

export { gsap, ScrollTrigger }
