import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, MapPin, Phone } from "lucide-react";
import { PROFILE, SOCIALS } from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";

/**
 * Contact section preserving verified email, LinkedIn, GitHub, and assistant trigger,
 * plus working clipboard copy for email.
 */
export default function Contact({ onOpenChat }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section className="section section--alt" id="contact">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="// 05 · CONTACT"
            title="Let's build intelligent software together."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="contact-box">
            <div>
              <h3 className="contact-box__title">Open to Internships &amp; Engineering Collaboration</h3>
              <p className="contact-box__desc">
                Seeking AI/ML or Full-Stack Development internships where I can contribute
                with Python, FastAPI, machine learning pipelines, and React.js/Next.js interfaces.
              </p>

              <div className="contact-box__email-row">
                <a href={`mailto:${PROFILE.email}`} className="contact-box__email">
                  {PROFILE.email}
                </a>
                <Button variant="secondary" size="sm" onClick={handleCopyEmail}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy Email"}
                </Button>
                <Button variant="primary" size="sm" onClick={onOpenChat}>
                  Ask Ayush AI
                </Button>
              </div>

              <div className="contact-box__meta">
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <MapPin size={14} /> {PROFILE.location}
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <Phone size={14} /> {PROFILE.phone}
                </span>
              </div>
            </div>

            <div className="contact-box__links">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="contact-link-card"
                  >
                    <div className="contact-link-card__left">
                      <Icon size={18} className="contact-link-card__icon" />
                      <div>
                        <strong>{social.label}</strong>
                        <span>{social.handle}</span>
                      </div>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
