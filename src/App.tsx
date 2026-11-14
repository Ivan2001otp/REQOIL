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

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Services />
        <Process />
        <SelectedWork />
        <Audience />
        {/* <Philosophy /> */}
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
