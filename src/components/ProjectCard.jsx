import { memo } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import TechBadge from './TechBadge'
import { badgeVariants } from '../AppRouter'

function ProjectCard({ project, delay = 0 }) {
  const liveHref = project.live ?? project.liveUrl
  const githubHref = project.github ?? project.githubUrl
  const projectStatus = project.status ?? (liveHref && !liveHref.includes('example.com') ? 'Live' : 'In Progress')

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      whileHover={{ y: -10, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="project-card glass-card"
    >
      <div className="project-image-wrap">
        <div className="project-image-overlay">
          <span>View Project</span>
        </div>
        <motion.img
          src={project.image ?? project.images?.[0]}
          alt={project.title}
          className="project-image"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4 }}
        />
      </div>
      <div className="project-content">
        <div className="project-meta-row">
          <motion.span
            className="project-category"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + delay }}
          >
            {project.category}
          </motion.span>
          <span className={`project-status-badge ${projectStatus === 'Live' ? 'project-status-live' : 'project-status-progress'}`}>
            {projectStatus}
          </span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.tagline}</p>
        <div className="tech-row">
          {project.techStack.slice(0, 5).map((item, index) => (
            <motion.div
              key={item}
              variants={badgeVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={index}
            >
              <TechBadge label={item} />
            </motion.div>
          ))}
        </div>
        <div className="project-actions">
          <div className="motion-button-wrap">
            <Link to={`/projects/${project.id}`} className="cta-button cta-button-primary btn-primary">
              View case study
              <ArrowRight size={16} />
            </Link>
          </div>
          {githubHref ? (
            <motion.a
              href={githubHref}
              target="_blank"
              rel="noreferrer"
              className="icon-link"
              aria-label={`${project.title} GitHub`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github size={16} />
            </motion.a>
          ) : null}
          {liveHref ? (
            <motion.a
              href={liveHref}
              target="_blank"
              rel="noreferrer"
              className="icon-link"
              aria-label={`${project.title} live link`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLink size={16} />
            </motion.a>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}

export default memo(ProjectCard)
