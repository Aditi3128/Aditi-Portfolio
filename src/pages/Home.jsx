import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { skillCategories } from '../data/skills'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import { PageWrapper, FadeUp, heroVariants, badgeVariants } from '../AppRouter'

gsap.registerPlugin(useGSAP)

const highlights = [
  { value: '7', label: 'Detailed project case studies' },
  { value: '2', label: 'Internships with real product workflows' },
  { value: 'MERN + AI', label: 'Core stack behind my strongest work' },
]

const heroLines = [
  'Building polished',
  'full-stack products',
  'with real workflows.',
]

export default function Home() {
  const heroRef = useRef(null)

  useGSAP(
    () => {
      gsap.fromTo('.hero-mesh', { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'power2.out' })
    },
    { scope: heroRef },
  )

  return (
    <PageWrapper>
      <div className="page-transition">
        <section className="hero-section section-spacing" ref={heroRef}>
          <div className="page-shell hero-grid">
            <div className="hero-copy-column">
              <motion.span className="eyebrow" variants={heroVariants} initial="hidden" animate="visible" custom={0}>
                Full Stack Developer Portfolio
              </motion.span>
              <motion.div className="hero-availability" variants={heroVariants} initial="hidden" animate="visible" custom={1}>
                <span className="availability-dot" />
                Currently Available for Work
              </motion.div>
              <div className="hero-title">
                {heroLines.map((line, index) => (
                  <motion.div
                    key={line}
                    className="hero-title-line"
                    initial={{ opacity: 0, x: -32 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.14 + index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {line}
                  </motion.div>
                ))}
              </div>
              <motion.p className="hero-copy" variants={heroVariants} initial="hidden" animate="visible" custom={3}>
                I&apos;m Aditi Gupta, a full stack MERN developer focused on React apps, backend workflows, product-ready interfaces, and startup ideas that feel clean, usable, and genuinely shippable.
              </motion.p>
              <motion.div className="hero-meta" variants={heroVariants} initial="hidden" animate="visible" custom={2}>
                <span><MapPin size={16} /> Gwalior, Madhya Pradesh</span>
                <span>Open to software engineering and product-focused roles</span>
              </motion.div>
              <motion.div className="hero-actions" variants={heroVariants} initial="hidden" animate="visible" custom={4}>
                <div className="motion-button-wrap">
                  <Link to="/projects" className="cta-button cta-button-primary btn-primary">
                    Explore projects
                    <ArrowRight size={16} />
                  </Link>
                </div>
                <div className="motion-button-wrap">
                  <Link to="/contact" className="cta-button cta-button-secondary btn-secondary">Contact me</Link>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="hero-visual-shell"
              initial={{ opacity: 0, x: 42 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-mesh" />
              <div className="hero-visual glass-card">
                <img
                  src="/aditi-photo.jpeg"
                  alt="Aditi Gupta"
                  className="hero-visual-image"
                />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section-spacing">
          <div className="page-shell stats-grid">
            {highlights.map((item, index) => (
              <FadeUp key={item.label} delay={0.1 + index * 0.1}>
                <div className="glass-card stat-card">
                  <strong>{item.value}</strong>
                  <p>{item.label}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </section>

        <section className="section-spacing">
          <div className="page-shell">
            <SectionHeading
              label="Featured Work"
              title="Case studies that show a clear problem, solution, stack, and outcome."
              subtitle="These projects are written to sound like real shipped work, with dedicated detail pages for recruiters who want more than a thumbnail and one vague sentence."
            />
            <div className="project-grid">
              {projects.filter((project) => project.featured).map((project, index) => (
                <ProjectCard key={project.id} project={project} delay={0.1 + index * 0.1} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-spacing">
          <div className="page-shell">
            <SectionHeading
              label="Stack"
              title="The tools I use most often when building polished product experiences."
              subtitle="I lean on a practical mix of frontend systems, backend APIs, cloud workflows, and motion libraries that support responsiveness and clean delivery."
            />
            <div className="skill-category-grid">
              {skillCategories.map((group, groupIndex) => (
                <FadeUp key={group.category} delay={0.1 + groupIndex * 0.1}>
                  <div className="glass-card skill-category-card">
                    <h3>{group.category}</h3>
                    <div className="tech-row">
                      {group.skills.map((skill, index) => (
                        <motion.span
                          key={skill}
                          className="skill-pill"
                          variants={badgeVariants}
                          initial="hidden"
                          whileInView="visible"
                          custom={index}
                          viewport={{ once: true }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  )
}
