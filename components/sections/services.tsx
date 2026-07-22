import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <AnimatedSection>
          <SectionHeading
            eyebrow="05 / Services"
            title="Software support from idea to upkeep."
            description="Clear, focused help for organisations and individuals who need software that works well and remains manageable."
          />
        </AnimatedSection>
        <div className="services-grid">
          {services.map(({ title, description, icon: Icon }, i) => (
            <AnimatedSection className="service" key={title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <Icon />
              <h3>{title}</h3>
              <p>{description}</p>
            </AnimatedSection>
          ))}
        </div>
        <Button href="#contact" variant="secondary" className="services-cta">
          Discuss a project <ArrowRight />
        </Button>
      </div>
    </section>
  );
}
