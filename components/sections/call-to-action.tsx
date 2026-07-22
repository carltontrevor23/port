import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
export function CallToAction() {
  return (
    <section className="cta-section">
      <div className="cta-inner container">
        <div>
          <span>Have a project in mind?</span>
          <h2>Let’s turn the idea into reliable, well-designed software.</h2>
        </div>
        <div>
          <Button href="#contact">
            Start a conversation <ArrowRight />
          </Button>
          <Button href="#projects" variant="secondary">
            View my projects
          </Button>
        </div>
      </div>
    </section>
  );
}
