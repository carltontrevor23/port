"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  LinkIcon,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { siteConfig } from "@/data/site-config";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
const fields = [
  { name: "name", label: "Name", placeholder: "Your name", type: "text" },
  {
    name: "email",
    label: "Email",
    placeholder: "you@company.com",
    type: "email",
  },
  {
    name: "company",
    label: "Company / organisation",
    placeholder: "Optional",
    type: "text",
  },
] as const;
export function Contact() {
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });
  async function submit(data: ContactInput) {
    setServerError("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!r.ok) throw new Error();
      reset();
    } catch {
      setServerError(
        "Your message could not be sent. Please email me directly instead.",
      );
    }
  }
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-grid container">
        <div>
          <SectionHeading
            eyebrow="07 / Contact"
            title="Let’s make the next idea useful."
            description="Share a little about what you’re building. I’ll reply with practical next steps."
          />
          <div className="contact-details">
            <a href={`mailto:${siteConfig.email}`}>
              <Mail />
              {siteConfig.email}
            </a>
            <a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`}>
              <Phone />
              {siteConfig.phone}
            </a>
            <span>
              <MapPin />
              {siteConfig.location}
            </span>
            <a href={siteConfig.github} target="_blank" rel="noreferrer">
              <Code2 />
              GitHub <ArrowUpRight />
            </a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
              <LinkIcon />
              LinkedIn <ArrowUpRight />
            </a>
          </div>
          <p className="availability-note">
            <i />
            {siteConfig.availability}
          </p>
        </div>
        <form onSubmit={handleSubmit(submit)} noValidate>
          {fields.map((f) => (
            <label key={f.name}>
              {f.label}
              <input
                {...register(f.name)}
                type={f.type}
                placeholder={f.placeholder}
                aria-invalid={!!errors[f.name]}
              />
              {errors[f.name] && <small>{errors[f.name]?.message}</small>}
            </label>
          ))}
          <div className="form-row">
            <label>
              Project type
              <select {...register("projectType")} defaultValue="">
                <option value="" disabled>
                  Select one
                </option>
                <option>Web application</option>
                <option>Frontend development</option>
                <option>Backend / API</option>
                <option>AI or automation</option>
                <option>Maintenance</option>
                <option>Other</option>
              </select>
              {errors.projectType && (
                <small>{errors.projectType.message}</small>
              )}
            </label>
          </div>
          <label>
            Tell me about the project
            <textarea
              {...register("message")}
              rows={6}
              placeholder="What are you trying to achieve and where do you need help?"
              aria-invalid={!!errors.message}
            />
            {errors.message && <small>{errors.message.message}</small>}
          </label>
          {serverError && (
            <p className="form-error" role="alert">
              {serverError}
            </p>
          )}
          {isSubmitSuccessful && (
            <p className="form-success" role="status">
              <CheckCircle2 /> Message sent. Thank you—I’ll be in touch.
            </p>
          )}
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="spin" />
                Sending…
              </>
            ) : (
              <>
                Send enquiry <ArrowUpRight />
              </>
            )}
          </Button>
        </form>
      </div>
    </section>
  );
}
