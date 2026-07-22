"use client";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/ui/social-links";
export function Hero() {
  const reduce = useReducedMotion();
  const ani = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: d, duration: 0.6 },
        };
  return (
    <section id="home" className="hero">
      <div className="hero-grid container">
        <div>
          <motion.p className="hero-kicker" {...ani(0.1)}>
            Software engineering · Web · Intelligent systems
          </motion.p>
          <motion.h1 {...ani(0.16)}>
            I build digital solutions that make work <em>easier.</em>
          </motion.h1>
          <motion.p className="hero-copy" {...ani(0.24)}>
            I am {siteConfig.name}, a software engineer and full-stack
            developer building reliable web applications, AI-assisted tools and
            data-driven systems.
          </motion.p>
          <motion.div className="hero-actions" {...ani(0.31)}>
            <Button href="#projects">
              View my work <ArrowDownRight />
            </Button>
            <Button href="#contact" variant="secondary">
              Contact me
            </Button>
          </motion.div>
          <motion.div className="hero-meta" {...ani(0.38)}>
            <SocialLinks />
            <a href={siteConfig.cv} download>
              <Download />
              CV
            </a>
            <span>
              <MapPin />
              Kampala, Uganda
            </span>
          </motion.div>
        </div>
        <motion.div className="portrait-card" {...ani(0.22)}>
          <div className="portrait-mark" aria-hidden="true">
            CA
          </div>
          <div className="portrait-caption">
            <span>Current focus</span>
            <strong>
              Building reliable software and intelligent systems for real-world use.
            </strong>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
