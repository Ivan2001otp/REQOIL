import { useEffect } from 'react'
import { CaseStudiesPage } from './components/case-study/CaseStudiesPage'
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
 * Minimal routing: "/" is the homepage, "/work" lists the case studies and "/work/<slug>" is one
 * of them. Links between pages are ordinary page loads, so no router library is needed.
 * (Vercel serves index.html for these paths via vercel.json.)
 */
function currentPage() {
  const match = /^\/work(?:\/([\w-]+))?\/?$/.exec(window.location.pathname)
  if (!match) return <Home />
  if (!match[1]) return <CaseStudiesPage />
  const project = findCaseStudy(match[1])
  return project ? <CaseStudyPage project={project} /> : <CaseStudiesPage />
}

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        {currentPage()}
      </main>
      <Footer />
    </>
  )
}

function Home() {
  // Arriving from another page with a hash (e.g. "/#faq"): the browser tries to scroll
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
