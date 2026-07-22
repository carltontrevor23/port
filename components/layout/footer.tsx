import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { SocialLinks } from "@/components/ui/social-links";
export function Footer() {
  return (
    <footer>
      <div className="footer-grid container">
        <div>
          <Link href="/" className="footer-name">
            {siteConfig.name}
          </Link>
          <p>
            Building thoughtful software for real people and practical problems.
          </p>
        </div>
        <div className="footer-links">
          {["About", "Projects", "Experience", "Services", "Contact"].map(
            (x) => (
              <Link href={`/#${x.toLowerCase()}`} key={x}>
                {x}
              </Link>
            ),
          )}
        </div>
        <SocialLinks />
      </div>
      <div className="footer-bottom container">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}
        </span>
      </div>
    </footer>
  );
}
