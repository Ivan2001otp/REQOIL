import { useEffect } from 'react'
import { CaseStudyPage } from './components/case-study/CaseStudyPage'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { Audience } from './components/sections/Audience'
import { Contact } from './components/sections/Contact'
import { Faq } from './components/sections/Faq'
import { Hero } from './components/sections/Hero'
// Philosophy ("06 / THE REQOIL STANDARD") is temporarily disabled — the section is kept intact in
// components/sections/Philosophy.tsx. To restore: uncomment this import and <Philosophy /> below,
// then renumber the sections after it: FAQ → 07, Contact → 08.
// import { Philosophy } from './components/sections/Philosophy'
import { Process } from './components/sections/Process'
import { SelectedWork } from './components/sections/SelectedWork'
import { Services } from './components/sections/Services'
import { findCaseStudy } from './lib/data'

/**
 * Minimal routing: "/" is the single-page site, "/work/<slug>" is a full case study.
 * Links between them are ordinary page loads, so no router library is needed.
 * (Vercel serves index.html for /work/* via vercel.json.)
 */
function currentCaseStudy() {
  const match = /^\/work\/([\w-]+)\/?$/.exec(window.location.pathname)
  return match ? findCaseStudy(match[1]) : undefined
}

export default function App() {
  const caseStudy = currentCaseStudy()

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        {caseStudy ? <CaseStudyPage project={caseStudy} /> : <Home />}
      </main>
      <Footer />
    </>
  )
}

function Home() {
  // Arriving from another page with a hash (e.g. "/#work"): the browser tries to scroll
  // before React has rendered the section, so scroll once it exists.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])

  return (
    <>
      <Hero />
      <About />
      <Services />
      <Process />
      <SelectedWork />
      <Audience />
      {/* <Philosophy /> */}
      <Faq />
      <Contact />
    </>
  )
}
