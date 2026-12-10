import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { PORTFOLIO_DATA, type Locale, type ProjectItem } from './data/portfolio'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { ProjectDrawer } from './components/ProjectDrawer'
import { Experience } from './components/Experience'
import { Capabilities } from './components/Capabilities'
import { About } from './components/About'
import { ContactFooter } from './components/ContactFooter'
import { PrintableCV } from './components/PrintableCV'
import { MacawCanvas } from './components/MacawCanvas'

export default function App() {
  const [locale, setLocale] = useState<Locale>('es')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const copy = PORTFOLIO_DATA[locale]

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'es' ? 'en' : 'es'))
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink">
        <MacawCanvas />
        <Navbar copy={copy.nav} locale={locale} onToggleLocale={handleToggleLocale} />

        <main className="relative z-10">
          <Hero copy={copy.hero} />
          <Projects copy={copy.projects} onSelectProject={setSelectedProject} />
          <Experience copy={copy.experience} />
          <Capabilities copy={copy.capabilities} />
          <About copy={copy.about} />
        </main>

        <ContactFooter copy={copy.contact} navLinks={copy.nav.links} />

        <ProjectDrawer
          project={selectedProject}
          copy={copy.projects}
          onClose={() => setSelectedProject(null)}
        />

        <PrintableCV copy={copy} />
      </div>
    </MotionConfig>
  )
}
