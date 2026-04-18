import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { skillCategories } from '../data/skills'
import { PageWrapper, FadeUp, badgeVariants } from '../AppRouter'

const pillars = [
  {
    title: 'Product-led frontend thinking',
    description:
      'I care about hierarchy, spacing, interaction feedback, and making technical projects look credible enough to feel like real products.',
  },
  {
    title: 'Backend features with real utility',
    description:
      'Instead of static mockups, I prefer features like JWT auth, S3 uploads, workflow states, and API-driven dashboards that support believable usage.',
  },
  {
    title: 'Visual experimentation that stays usable',
    description:
      'Whether it is AI-assisted room previews or 3D walkthroughs, I try to keep the experience polished without making it hard to navigate.',
  },
]

export default function About() {
  return (
    <PageWrapper>
      <div className="page-transition">
        <section className="section-spacing">
          <div className="page-shell about-layout">
            <div>
              <SectionHeading
                label="About"
                title="Product-minded development with equal attention to implementation and presentation quality."
                subtitle="I enjoy turning early ideas into working interfaces that feel organized, premium, and specific. My strongest work usually combines React UI, backend workflows, and a concrete use case instead of vague demo copy."
              />
              <div className="about-copy glass-card">
                <FadeUp delay={0.1}>
                  <p>
                    My portfolio focuses on believable technical stories: crowdfunding workflows with AWS S3, AI-assisted room visualization with OpenCV, e-commerce product flows, and interactive 3D layouts that make concepts easier to understand.
                  </p>
                </FadeUp>
                <FadeUp delay={0.2}>
                  <p>
                    I like building interfaces that communicate quickly, especially for recruiters or product teams who need to understand what was built, why it mattered, and what technologies supported it.
                  </p>
                </FadeUp>
              </div>
            </div>
            <FadeUp delay={0.2}>
              <div className="about-photo glass-card">
                <img src="/aditi-photo.jpeg" alt="Aditi Gupta portrait" />
              </div>
            </FadeUp>
          </div>
        </section>

        <section className="section-spacing">
          <div className="page-shell pillar-grid">
            {pillars.map((pillar, index) => (
              <FadeUp key={pillar.title} delay={0.1 + index * 0.1}>
                <article className="glass-card pillar-card">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              </FadeUp>
            ))}
          </div>
        </section>

        <section className="section-spacing">
          <div className="page-shell">
            <SectionHeading
              label="Skill Groups"
              title="A stack shaped around modern product delivery."
              subtitle="This is the combination I rely on most when building frontend-heavy applications with real backend support."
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
