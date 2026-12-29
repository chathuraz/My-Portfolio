import Contact from '@/components/Contact'
import Experience from '@/components/Experience'
import Flourish from '@/components/Flourish'
import Hero from '@/components/Hero'
import Nav from '@/components/Nav'
import Orbit from '@/components/Orbit'
import Projects from '@/components/Projects'
import Record from '@/components/Record'
import SmoothScroll from '@/components/SmoothScroll'
import Statement from '@/components/Statement'
import Toolkit from '@/components/Toolkit'
import Work from '@/components/Work'

// Scroll triggers are created in this order, so pinned sections must stay
// above the sections they push down. Orbit measures them all, so it is last.
export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Work />
        <Experience />
        <Toolkit />
        <Projects />
        <Record />
        <Contact />
      </main>
      <Orbit />
      <Flourish />
    </>
  )
}
