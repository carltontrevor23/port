import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
const process = [
  {
    n: "01",
    t: "Discovery",
    d: "Understand the users, goals, constraints and definition of success.",
  },
  {
    n: "02",
    t: "Planning",
    d: "Shape scope, priorities, architecture and a realistic delivery path.",
  },
  {
    n: "03",
    t: "Design",
    d: "Map clear user flows and interfaces before implementation.",
  },
  {
    n: "04",
    t: "Development",
    d: "Build in maintainable increments with visible progress.",
  },
  {
    n: "05",
    t: "Testing",
    d: "Validate core journeys, edge cases, quality and accessibility.",
  },
  {
    n: "06",
    t: "Delivery & support",
    d: "Launch, document, hand over and improve with real feedback.",
  },
];
export function Process() {
  return (
    <section className="section process-section">
      <div className="container">
        <AnimatedSection>
          <SectionHeading
            eyebrow="06 / Process"
            title="A calm, visible path to delivery."
          />
        </AnimatedSection>
        <div className="process-grid">
          {process.map((x) => (
            <AnimatedSection className="process-step" key={x.n}>
              <span>{x.n}</span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
