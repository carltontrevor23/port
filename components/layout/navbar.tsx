"use client";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site-config";
const links = ["About", "Projects", "Experience", "Services", "Contact"];
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(scrollY > 16);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="nav-inner container">
        <Link href="/#home" className="logo" aria-label="Home">
          <span>{siteConfig.initials}</span>
          <span className="logo-name">Carlton Ayebare</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link href="/#home">Home</Link>
          {links.map((x) => (
            <Link href={`/#${x.toLowerCase()}`} key={x}>
              {x}
            </Link>
          ))}
          <a className="nav-cv" href={siteConfig.cv} download>
            <Download />
            Download CV
          </a>
        </nav>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {["Home", ...links].map((x) => (
              <Link
                onClick={() => setOpen(false)}
                href={`/#${x.toLowerCase()}`}
                key={x}
              >
                {x}
              </Link>
            ))}
            <a href={siteConfig.cv} download>
              Download CV
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
