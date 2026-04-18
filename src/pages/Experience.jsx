import SectionHeading from '../components/SectionHeading'
import { experience } from '../data/experience'
import { PageWrapper, FadeUp } from '../AppRouter'

export default function Experience() {
  return (
    <PageWrapper>
      <div className="page-transition">
        <section className="section-spacing">
          <div className="page-shell">
            <SectionHeading
              label="Experience"
              title="Internship work and academic delivery that fed directly into these product-style projects."
              subtitle="The focus here is on real responsibilities, integrations, and technical exposure rather than inflated numbers or filler stats."
            />
            <div className="timeline-list">
              {experience.map((item, index) => (
                <FadeUp key={`${item.company}-${item.duration}`} delay={0.1 + index * 0.1}>
                  <article className="glass-card timeline-item">
                    <div className="timeline-topline">
                      <div>
                        <span className="eyebrow">{item.duration}</span>
                        <h3>{item.role}</h3>
                        <p>{item.company}</p>
                      </div>
                      <span className="timeline-meta">{item.type} • {item.location}</span>
                    </div>
                    <ul className="detail-list">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  )
}
