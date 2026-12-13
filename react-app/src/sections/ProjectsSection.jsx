import ProjectCard from '../components/ProjectCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { projects } from '../data/portfolio.js'

export default function ProjectsSection() {
  return (
    <section
      aria-labelledby="projects-title"
      className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
      id="projects"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="animate-fade-up">
          <SectionHeading
            className="max-w-3xl"
            description="Project work and concepts from IoT, finance, and healthcare. Status labels distinguish exhibition participation from planned or conceptual work."
            eyebrow="Selected projects"
            headingId="projects-title"
            title="Applying technology to practical problems"
          />
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              featured={index === 0}
              index={index}
              key={project.name}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
