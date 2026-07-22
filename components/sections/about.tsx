import { Check } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
const principles = [
  "Build for real user needs",
  "Prioritise reliability and maintainability",
  "Keep interfaces simple and intuitive",
  "Write clean, well-structured code",
  "Continuously learn and improve",
];
export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <AnimatedSection>
          <SectionHeading
            eyebrow="01 / About"
            title="Practical thinking, careful execution."
          />
        </AnimatedSection>
        <div className="about-grid">
          <AnimatedSection className="about-copy">
            <p className="lead">
              I am a Software Engineer passionate about 
              turning real problems into useful
              digital products.
            </p>
            <p>
              My focus spans full-stack web development, artificial
              intelligence and data-driven systems. I enjoy working from a
              clear understanding of the user through to maintainable
              implementation and explaining technical choices in plain language
              along the way.
            </p>
            <p>
              I’m especially interested in software that improves access to
              information, supports better decisions or simplifies a complex
              process.
            </p>
          </AnimatedSection>
          <AnimatedSection className="principles">
            <span className="mini-title">How I work</span>
            {principles.map((x) => (
              <div key={x}>
                <Check />
                <span>{x}</span>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
