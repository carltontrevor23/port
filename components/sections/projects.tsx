"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";
const filters = [
  "All",
  "Full Stack",
  "Backend",
  "Frontend",
  "AI & Automation",
  "Business Projects",
] as const;
export function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const shown =
    active === "All"
      ? projects
      : projects.filter((p) => p.category.includes(active));
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="03 / Selected work"
          title="Projects built around real problems."
          description="A selection of academic and independent work. Each case study documents the context, approach and lessons without invented outcomes."
        />
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((x) => (
            <button
              onClick={() => setActive(x)}
              aria-pressed={active === x}
              key={x}
            >
              {x}
            </button>
          ))}
        </div>
        <motion.div layout className="projects-grid">
          {shown.map((p, i) => (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={p.slug}
            >
              <ProjectCard project={p} index={i} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
