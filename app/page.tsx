import { Navbar } from '@/components/portfolio/navbar'
import { Hero } from '@/components/portfolio/hero'
import { Skills } from '@/components/portfolio/skills'
import { Projects } from '@/components/portfolio/projects'
import { Activities } from '@/components/portfolio/activities'
import { Contact } from '@/components/portfolio/contact'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Activities />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-ink-muted">
        © 2026 윤채영. All rights reserved.
      </footer>
    </>
  )
}
