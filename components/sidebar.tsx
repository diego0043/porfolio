'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

interface SidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const sections = [
    { id: 'about', label: 'Acerca de' },
    { id: 'experience', label: 'Experiencia' },
    { id: 'projects', label: 'Proyectos' },
    { id: 'contact', label: 'Contacto' },
  ]

  const handleSectionClick = (sectionId: string) => {
    onSectionChange(sectionId)
    setIsOpen(false)
  }

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-6 z-50 md:hidden p-2 hover:bg-secondary rounded-lg transition"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-card border-r border-border flex flex-col p-8 transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="mb-12 mt-12 md:mt-0">
          <h1 className="text-2xl font-bold text-foreground">Diego Valencia</h1>
          <p className="text-sm text-muted-foreground mt-1">
            QA Senior & Developer
          </p>
        </div>

        {/* Navigation */}
        <nav className="space-y-6 flex-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => handleSectionClick(section.id)}
              className={`block text-left w-full px-0 py-2 text-sm font-medium transition-colors border-l-2 pl-4 ${
                activeSection === section.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {section.label}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="pt-8 border-t border-border text-xs text-muted-foreground space-y-2">
          <p>© 2024 Diego Valencia</p>
          <p>El Salvador</p>
        </div>
      </aside>
    </>
  )
}
