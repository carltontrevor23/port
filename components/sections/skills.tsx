import { skillGroups } from "@/data/skills";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
export function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <AnimatedSection>
          <SectionHeading
            eyebrow="02 / Capabilities"
            title="Tools chosen for the problem."
            description="A grounded toolkit spanning product interfaces, application logic, data, intelligent systems and quality."
          />
        </AnimatedSection>
        <div className="skills-grid">
          {skillGroups.map((g, i) => (
            <AnimatedSection className="skill-group" key={g.name}>
              <span className="skill-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{g.name}</h3>
              <div className="tags">
                {g.items.map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
