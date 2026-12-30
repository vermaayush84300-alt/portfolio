import React from "react";
import { ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { PROFILE, RESUME_FILENAME, RESUME_URL } from "../data/portfolioData";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";

/**
 * Focused Hero section introducing Ayush, core stack, and internship availability.
 */
export default function Hero({ onNavigate }) {
  return (
    <section className="hero" id="home">
      <div className="container hero__grid">
        <div className="hero__content">
          <Reveal>
            <div className="hero__top-meta">
              <span className="hero__status-pill">
                <span className="status-dot" aria-hidden="true" />
                <strong>{PROFILE.availability}</strong>
                <span>·</span>
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="hero__identity-line">
              <span className="hero__name">{PROFILE.name}</span>
              <span className="hero__divider" aria-hidden="true">/</span>
              <span className="hero__role-label">{PROFILE.positioning}</span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="hero__headline">
              {PROFILE.headline.lead}{" "}
              <span className="hero__headline-accent">{PROFILE.headline.accent}</span>{" "}
              {PROFILE.headline.end}
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="hero__description">{PROFILE.intro}</p>
          </Reveal>

          <Reveal delay={230}>
            <div className="hero__specs" aria-label="Core technology specializations">
              {PROFILE.heroSpecializations.map((tech) => (
                <span key={tech} className="tech-label">
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="hero__actions">
              <Button
                variant="primary"
                size="md"
                onClick={() => onNavigate("projects")}
              >
                Explore Projects
                <ArrowUpRight size={16} className="btn__icon-move" />
              </Button>
              <Button
                href={RESUME_URL}
                download={RESUME_FILENAME}
                variant="secondary"
                size="md"
              >
                Download Resume
                <Download size={16} className="btn__icon-down" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={330}>
            <div className="hero__socials">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
              >
                <Github size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140} className="hero__visual">
          <aside className="profile-frame" aria-label="Developer profile overview">
            <div className="profile-frame__header">
              <span className="profile-frame__code">PROFILE // AK-2029</span>
              <span className="profile-frame__live">
                <span className="status-dot" aria-hidden="true" />
                OPEN TO INTERNSHIPS
              </span>
            </div>

            <div className="profile-frame__portrait">
              <div className="profile-frame__portrait-grid" aria-hidden="true" />
              <div className="profile-frame__portrait-glow" aria-hidden="true" />
              <div className="profile-frame__emblem" aria-hidden="true">
                {PROFILE.monogram}
              </div>
              <span className="profile-frame__caption">
                {PROFILE.degreeShort.toUpperCase()}
              </span>
            </div>

            <div className="profile-frame__specs">
              <div className="profile-spec">
                <span className="profile-spec__label">CGPA</span>
                <span className="profile-spec__value">{PROFILE.cgpa}</span>
              </div>
              <div className="profile-spec">
                <span className="profile-spec__label">1ST YR YGPA</span>
                <span className="profile-spec__value">9.31 / 10</span>
              </div>
              <div className="profile-spec">
                <span className="profile-spec__label">PRIMARY STACK</span>
                <span className="profile-spec__value">Python · FastAPI</span>
              </div>
              <div className="profile-spec">
                <span className="profile-spec__label">DSA (C++)</span>
                <span className="profile-spec__value">100+ Solved</span>
              </div>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
