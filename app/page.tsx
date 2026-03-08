'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { AboutSection } from '@/components/about-section'
import { ExperienceSection } from '@/components/experience-section'
import { ProjectsSection } from '@/components/projects-section'
import { ContactSection } from '@/components/contact-section'

export default function Home() {
  const [activeSection, setActiveSection] = useState('about')

  const renderSection = () => {
    switch (activeSection) {
      case 'about':
        return <AboutSection />
      case 'experience':
        return <ExperienceSection />
      case 'projects':
        return <ProjectsSection />
      case 'contact':
        return <ContactSection />
      default:
        return <AboutSection />
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />

      {/* Main Content */}
      <main className="flex-1 p-6 pt-20 md:p-12 md:pt-12 max-w-4xl">
        <div className="animate-in fade-in duration-500">
          {renderSection()}
        </div>
      </main>
    </div>
  )
}
