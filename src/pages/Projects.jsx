import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data/projects'
import { PageWrapper } from '../AppRouter'

export default function Projects() {
  return (
    <PageWrapper>
      <div className="page-transition">
        <section className="section-spacing">
          <div className="page-shell">
            <SectionHeading
              label="Projects"
              title="A routed project library with dedicated detail pages for each case study."
              subtitle="Every card below links to a separate page with a larger banner image, project story, feature list, tech stack, and external links."
            />
            <div className="project-grid">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} delay={0.1 + (index % 3) * 0.1} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  )
}
