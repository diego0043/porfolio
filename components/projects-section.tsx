'use client'

import { ExternalLink, Github } from 'lucide-react'

export function ProjectsSection() {
  const projects = [
    {
      title: 'E-commerce Test Automation Suite',
      description:
        'Framework completo de automatización para plataforma de e-commerce con Cypress. Implementé pruebas end-to-end para flujos críticos de compra, checkout y pagos. Reducción del 60% en tiempo de ejecución manual.',
      technologies: [
        'Cypress',
        'JavaScript',
        'GitHub Actions',
        'Allure Reports',
      ],
      links: {
        github: 'https://github.com',
        demo: 'https://example.com',
      },
    },
    {
      title: 'Performance Testing Dashboard',
      description:
        'Herramienta de monitoreo y reporte de pruebas de rendimiento. Desarrollé un dashboard que permite visualizar métricas de carga, tiempos de respuesta y análisis de tendencias en tiempo real.',
      technologies: ['Python', 'React', 'PostgreSQL', 'WebSockets'],
      links: {
        github: 'https://github.com',
      },
    },
    {
      title: 'API Test Automation Framework',
      description:
        'Framework reutilizable para pruebas de APIs REST con Playwright. Incluye validación de schemas, manejo de tokens JWT, y generación de reportes detallados. Utilizado por 3+ equipos.',
      technologies: ['Playwright', 'Node.js', 'REST API', 'Docker'],
      links: {
        github: 'https://github.com',
      },
    },
    {
      title: 'Mobile App Testing Automation',
      description:
        'Solución de automatización para aplicaciones móviles iOS y Android. Implementé estrategia de pruebas cross-browser en Appium con integración CI/CD. Cobertura del 85% en escenarios críticos.',
      technologies: [
        'Appium',
        'Java',
        'TestNG',
        'Jenkins',
        'Sauce Labs',
      ],
      links: {
        github: 'https://github.com',
      },
    },
  ]

  return (
    <section className="space-y-8">
      <h2 className="text-4xl font-bold text-foreground">Proyectos Destacados</h2>

      <div className="grid grid-cols-1 gap-6">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="group border border-border rounded-lg p-6 hover:border-primary hover:bg-card/50 transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
              </div>
              <div className="flex gap-3 mt-4 md:mt-0">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                    aria-label="GitHub repository"
                  >
                    <Github size={18} />
                  </a>
                )}
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                    aria-label="View demo"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>

            <p className="text-foreground/70 text-sm leading-relaxed mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, techIdx) => (
                <span
                  key={techIdx}
                  className="inline-block px-3 py-1 text-xs rounded-full bg-secondary text-foreground/70 border border-border group-hover:border-primary/30 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
