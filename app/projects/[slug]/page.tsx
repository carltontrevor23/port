import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Code2, ExternalLink } from "lucide-react";
import { projects, getProject } from "@/data/projects";
import { Button } from "@/components/ui/button";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p
    ? {
        title: p.title,
        description: p.summary,
        alternates: { canonical: `/projects/${p.slug}` },
      }
    : { title: "Project not found" };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];
  return (
    <article className="project-detail">
      <header className="project-detail-head container">
        <Link href="/#projects" className="back-link">
          <ArrowLeft />
          All projects
        </Link>
        <div className="project-status">
          <span>{p.category.join(" · ")}</span>
          <span>{p.status}</span>
        </div>
        <h1>{p.title}</h1>
        <p>{p.summary}</p>
        <div className="detail-actions">
          {p.github && (
            <Button href={p.github} variant="secondary">
              <Code2 />
              Source code
            </Button>
          )}
          {p.demo && (
            <Button href={p.demo}>
              Live demo <ExternalLink />
            </Button>
          )}
        </div>
      </header>
      <div className="detail-image container">
        <Image src={p.image} alt={p.imageAlt} fill priority sizes="100vw" />
      </div>
      <div className="detail-grid container">
        <aside>
          <span>My role</span>
          <strong>{p.role}</strong>
          <span>Technologies</span>
          <div className="tags compact">
            {p.technologies.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </aside>
        <div className="detail-content">
          <section>
            <h2>Context & problem</h2>
            <p>{p.problem}</p>
          </section>
          <section>
            <h2>The solution</h2>
            <p>{p.solution}</p>
          </section>
          <section>
            <h2>Implementation</h2>
            <p>{p.architecture}</p>
          </section>
          <section>
            <h2>Key features</h2>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Challenges</h2>
            <p>{p.challenges}</p>
          </section>
          <section>
            <h2>Lessons learned</h2>
            <p>{p.lessons}</p>
          </section>
        </div>
      </div>
      <Link className="next-project" href={`/projects/${next.slug}`}>
        <span>Next project</span>
        <strong>{next.title}</strong>
        <ArrowRight />
      </Link>
    </article>
  );
}
