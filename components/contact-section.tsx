'use client'

import { Github, Linkedin, Mail, MessageSquare } from 'lucide-react'
import { useState } from 'react'

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica para enviar el email
    console.log('Formulario enviado:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const socialLinks = [
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:diego@example.com',
      text: 'diego@example.com',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      text: 'linkedin.com/in/diego-valencia',
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com',
      text: 'github.com/diego-valencia',
    },
  ]

  return (
    <section className="space-y-12">
      <div>
        <h2 className="text-4xl font-bold text-foreground mb-6">
          Ponte en contacto
        </h2>
        <p className="text-foreground/70 leading-relaxed max-w-2xl">
          Siempre estoy interesado en oír sobre nuevos proyectos y oportunidades.
          No dudes en contactarme si tienes alguna pregunta o simplemente quieres saludar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-6">
            Envíame un mensaje
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Nombre
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                placeholder="Tu nombre"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition resize-none"
                placeholder="Tu mensaje aquí..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-accent transition-colors"
            >
              {submitted ? '✓ Mensaje enviado' : 'Enviar mensaje'}
            </button>
          </form>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-6">
            Conecta conmigo
          </h3>
          <div className="space-y-4">
            {socialLinks.map((link, idx) => {
              const Icon = link.icon
              return (
                <a
                  key={idx}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary hover:bg-card/50 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-secondary group-hover:bg-primary/10 transition-colors">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      {link.label}
                    </p>
                    <p className="text-foreground group-hover:text-primary transition-colors">
                      {link.text}
                    </p>
                  </div>
                </a>
              )
            })}

            {/* Additional Info */}
            <div className="mt-8 pt-8 border-t border-border space-y-4">
              <h4 className="font-semibold text-foreground text-sm">
                Información adicional
              </h4>
              <div className="space-y-2 text-sm text-foreground/70">
                <p>
                  <span className="font-medium">Ubicación:</span> El Salvador
                </p>
                <p>
                  <span className="font-medium">Disponibilidad:</span> Proyectos freelance,
                  time & materials, o posiciones de tiempo completo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
