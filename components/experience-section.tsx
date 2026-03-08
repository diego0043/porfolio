export function ExperienceSection() {
  const experiences = [
    {
      title: 'QA Senior Automation Engineer',
      company: 'Tech Innovations SV',
      period: '2022 - Presente',
      description:
        'Liderando la estrategia de automatización para aplicaciones web y móviles. Implementé frameworks de pruebas reutilizables y reduje el tiempo de ejecución de suites de pruebas en 60%.',
      technologies: ['Cypress', 'Playwright', 'Python', 'Jenkins', 'GitHub Actions'],
    },
    {
      title: 'QA Engineer | Full Stack QA',
      company: 'Digital Solutions Central America',
      period: '2019 - 2022',
      description:
        'Ejecuté pruebas manuales y automatizadas para plataformas de e-commerce. Colaboré con equipos de desarrollo en la implementación de tests unitarios e integración.',
      technologies: [
        'Selenium',
        'TestNG',
        'REST API Testing',
        'TestRail',
        'SQL',
      ],
    },
    {
      title: 'QA Tester | Developer',
      company: 'Startup Tech SV',
      period: '2018 - 2019',
      description:
        'Realicé pruebas manuales y comencé con automatización básica. Desarrollé scripts en Python para validación de datos y reporting.',
      technologies: ['Manual Testing', 'Python', 'JavaScript', 'Git'],
    },
    {
      title: 'Junior Developer / QA',
      company: 'Software Development Agency',
      period: '2016 - 2018',
      description:
        'Inicié mi carrera en desarrollo web y QA. Trabajé con HTML, CSS, JavaScript y participé en pruebas funcionales de aplicaciones.',
      technologies: ['JavaScript', 'HTML/CSS', 'PHP', 'MySQL'],
    },
  ]

  return (
    <section className="space-y-8">
      <h2 className="text-4xl font-bold text-foreground">Experiencia</h2>

      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className="border-l-2 border-primary pl-6 py-2 hover:border-accent transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {exp.title}
                </h3>
                <p className="text-primary font-medium">{exp.company}</p>
              </div>
              <span className="text-sm text-muted-foreground mt-2 md:mt-0 whitespace-nowrap">
                {exp.period}
              </span>
            </div>

            <p className="text-foreground/70 text-sm leading-relaxed mb-4">
              {exp.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {exp.technologies.map((tech, techIdx) => (
                <span
                  key={techIdx}
                  className="inline-block px-3 py-1 text-xs rounded-full bg-secondary text-foreground/70 border border-border"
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
