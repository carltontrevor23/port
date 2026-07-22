import { Code2, LinkIcon, Mail } from "lucide-react";
import { siteConfig } from "@/data/site-config";
export function SocialLinks() {
  return (
    <div className="social-links">
      <a
        href={siteConfig.github}
        target="_blank"
        rel="noreferrer"
        aria-label="Carlton on GitHub"
      >
        <Code2 />
      </a>
      <a
        href={siteConfig.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="Carlton on LinkedIn"
      >
        <LinkIcon />
      </a>
      <a href={`mailto:${siteConfig.email}`} aria-label="Email Carlton">
        <Mail />
      </a>
    </div>
  );
}
