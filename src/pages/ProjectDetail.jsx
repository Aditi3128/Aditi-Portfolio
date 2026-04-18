import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Github } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import TechBadge from '../components/TechBadge'
import { projects } from '../data/projects'
import { PageWrapper, FadeUp, badgeVariants } from '../AppRouter'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((item) => item.id === id)

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  const heroImage = project.banner ?? project.image ?? project.images?.[0]
  const githubHref = project.github ?? project.githubUrl
  const liveHref = project.live ?? project.liveUrl
  const detailSections = [
    { label: 'Problem', content: project.problem ?? project.description },
    { label: 'Solution', content: project.solution ?? project.longDescription },
    { label: 'Outcome', content: project.outcome ?? 'Built to connect product vision with a polished, real-world full-stack delivery story.' },
  ]

  return (
    <PageWrapper>
      <div className="page-transition">
        <section className="section-spacing">
          <div className="page-shell">
            <Link to="/projects" className="detail-back-link">
              <ArrowLeft size={16} /> Back to projects
            </Link>

            <div className="project-detail-hero glass-card">
              <motion.img
                src={heroImage}
                alt={project.title}
                className="project-detail-banner"
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
              <div className="project-detail-overlay">
                <span className="eyebrow">{project.category}</span>
                <motion.h1
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  {project.title}
                </motion.h1>
                <p>{project.tagline}</p>
                <div className="project-actions">
                  {githubHref ? (
                    <div className="motion-button-wrap">
                      <a href={githubHref} target="_blank" rel="noreferrer" className="cta-button cta-button-secondary">
                        <Github size={16} /> GitHub
                      </a>
                    </div>
                  ) : null}
                  {liveHref ? (
                    <div className="motion-button-wrap">
                      <a href={liveHref} target="_blank" rel="noreferrer" className="cta-button cta-button-primary btn-primary">
                        Live link <ExternalLink size={16} />
                      </a>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-spacing section-spacing-sm">
          <div className="page-shell detail-grid">
            {detailSections.map((section, index) => (
              <FadeUp key={section.label} delay={0.2 + index * 0.1}>
                <article className="glass-card detail-card">
                  <span className="detail-label">{section.label}</span>
                  <p>{section.content}</p>
                </article>
              </FadeUp>
            ))}
          </div>
        </section>

        <section className="section-spacing section-spacing-sm">
          <div className="page-shell detail-columns">
            <FadeUp delay={0.2}>
              <article className="glass-card detail-card">
                <span className="detail-label">Key Features</span>
                <ul className="detail-list">
                  {project.features.map((feature, index) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </article>
            </FadeUp>
            <FadeUp delay={0.4}>
              <article className="glass-card detail-card">
                <span className="detail-label">Tech Stack</span>
                <div className="tech-row">
                  {project.techStack.map((tech, index) => (
                    <motion.div
                      key={tech}
                      variants={badgeVariants}
                      initial="hidden"
                      whileInView="visible"
                      custom={index}
                      viewport={{ once: true }}
                    >
                      <TechBadge label={tech} />
                    </motion.div>
                  ))}
                </div>
              </article>
            </FadeUp>
          </div>
        </section>
      </div>
    </PageWrapper>
  )
}
