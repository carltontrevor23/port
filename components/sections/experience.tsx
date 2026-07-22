import { experience } from "@/data/experience";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
export function Experience() {
  return (
    <section id="experience" className="section alt-section">
      <div className="container">
        <AnimatedSection>
          <SectionHeading
            eyebrow="04 / Experience"
            title="Learning by building and leading."
            description="Education, virtual experience and student leadership—presented exactly as documented."
          />
        </AnimatedSection>
        <div className="timeline">
          {experience.map((x, i) => (
            <AnimatedSection className="timeline-item" key={x.role}>
              <span className="timeline-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <span className="timeline-date">
                  {x.dates} · {x.location}
                </span>
                <h3>{x.role}</h3>
                <h4>{x.organisation}</h4>
                <p>{x.description}</p>
                <ul>
                  {x.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                {x.technologies && (
                  <div className="tags compact">
                    {x.technologies.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
