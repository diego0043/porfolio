export function AboutSection() {
  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-4xl font-bold text-foreground mb-6">
          Acerca de mí
        </h2>
        <div className="space-y-4 text-foreground/80 leading-relaxed">
          <p>
            Soy un QA Senior con más de 8 años de experiencia en pruebas de software, 
            especializado tanto en pruebas manuales como en automatización de pruebas. 
            Mi pasión es asegurar la calidad del software mediante estrategias efectivas 
            y herramientas modernas.
          </p>
          <p>
            Además de mis habilidades en QA, tengo sólida experiencia como desarrollador, 
            lo que me permite comprender profundamente la arquitectura del código y los 
            desafíos del desarrollo. Esta combinación única me da una perspectiva integral 
            para identificar problemas antes de que lleguen a producción.
          </p>
          <p>
            Tengo experiencia trabajando con equipos ágiles, implementando frameworks 
            de pruebas, CI/CD, y manteniendo altos estándares de calidad en aplicaciones 
            web y móviles. Soy solucionador de problemas apasionado que busca siempre 
            mejorar los procesos y la eficiencia del equipo.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-border">
        <div>
          <h3 className="font-semibold text-foreground mb-4">Habilidades QA</h3>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>• Automatización de pruebas (Selenium, Cypress, Playwright)</li>
            <li>• Pruebas manuales y estrategias de testing</li>
            <li>• Gestión de casos de prueba (TestRail, Xray)</li>
            <li>• CI/CD y automatización (Jenkins, GitHub Actions)</li>
            <li>• Pruebas de API y servicios web</li>
            <li>• Pruebas de rendimiento y carga</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-4">Tecnologías Dev</h3>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>• JavaScript / TypeScript</li>
            <li>• React, Next.js, Node.js</li>
            <li>• Python, Java, SQL</li>
            <li>• REST APIs, GraphQL</li>
            <li>• Git, Docker</li>
            <li>• Herramientas BDD y Gherkin</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
