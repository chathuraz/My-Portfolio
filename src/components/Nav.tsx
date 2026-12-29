'use client'

import { useEffect, useRef, useState } from 'react'
import { profile } from '@/data/content'
import { scroller } from '@/lib/motion'

const links = [
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Toolkit', '#toolkit'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  // Out of the way while reading down, back as soon as you scroll up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 6) return
      setHidden(y > last && y > window.innerHeight * 0.5)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    scroller.lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    const wide = window.matchMedia('(min-width: 900px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.documentElement.style.overflow = ''
      scroller.lenis?.start()
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="nav" data-open={open} data-hidden={hidden && !open}>
      <a href="#top" className="nav-name" onClick={() => setOpen(false)}>
        Chathura Sajeewa
      </a>
      <button
        ref={button}
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nav-links" aria-label="Main">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href={profile.cv} target="_blank" rel="noopener">CV</a>
      </nav>
    </header>
  )
}
