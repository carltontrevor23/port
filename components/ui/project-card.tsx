import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import type { Project } from "@/types";
export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} className="project-image">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <span>{String(index + 1).padStart(2, "0")}</span>
      </Link>
      <div className="project-body">
        <div className="project-status">
          <span>{project.category[0]}</span>
          <span>{project.status}</span>
        </div>
        <h3>
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p>{project.summary}</p>
        <div className="tags compact">
          {project.technologies.slice(0, 5).map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <div className="project-links">
          <Link href={`/projects/${project.slug}`}>
            View case study <ArrowUpRight />
          </Link>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              <Code2 /> Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
