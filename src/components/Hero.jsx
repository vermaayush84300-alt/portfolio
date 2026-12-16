import React from "react";
import { ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { PROFILE, RESUME_FILENAME, RESUME_URL } from "../data/portfolioData";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";

/**
 * Hero section immediately communicating who Ayush is, what he builds,
 * the technologies he uses, and the opportunities he is seeking.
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
              Building <span className="hero__headline-accent">Intelligent Systems</span> That Solve Real-World Problems.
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
            <span className="profile-frame__corner profile-frame__corner--tl" aria-hidden="true" />
            <span className="profile-frame__corner profile-frame__corner--tr" aria-hidden="true" />
            <span className="profile-frame__corner profile-frame__corner--bl" aria-hidden="true" />
            <span className="profile-frame__corner profile-frame__corner--br" aria-hidden="true" />

            <div className="profile-frame__header">
              <span className="profile-frame__code">SYS.PROFILE // AK-2029</span>
              <span className="profile-frame__live">
                <span className="status-dot" aria-hidden="true" />
                ACTIVE
              </span>
            </div>

            <div className="profile-frame__portrait">
              <div className="profile-frame__portrait-grid" aria-hidden="true" />
              <div className="profile-frame__portrait-glow" aria-hidden="true" />
              <div className="profile-frame__emblem" aria-hidden="true">
                {PROFILE.monogram}
              </div>
              <span className="profile-frame__caption">
                B.TECH CSE (AI &amp; ML) · ABES EC
              </span>
            </div>

            <div className="profile-frame__specs">
              <div className="profile-spec">
                <span className="profile-spec__label">CGPA</span>
                <span className="profile-spec__value">{PROFILE.cgpa}</span>
                <span className="profile-spec__meter" aria-hidden="true"><span style={{ "--meter-value": "92%" }} /></span>
              </div>
              <div className="profile-spec">
                <span className="profile-spec__label">1ST YR YGPA</span>
                <span className="profile-spec__value">9.31 / 10</span>
                <span className="profile-spec__meter" aria-hidden="true"><span style={{ "--meter-value": "93.1%" }} /></span>
              </div>
              <div className="profile-spec">
                <span className="profile-spec__label">PRIMARY STACK</span>
                <span className="profile-spec__value">Python · FastAPI</span>
                <span className="profile-spec__meter profile-spec__meter--stack" aria-hidden="true"><span style={{ "--meter-value": "82%" }} /></span>
              </div>
              <div className="profile-spec">
                <span className="profile-spec__label">DSA (C++)</span>
                <span className="profile-spec__value">100+ Solved</span>
                <span className="profile-spec__meter profile-spec__meter--practice" aria-hidden="true"><span style={{ "--meter-value": "100%" }} /></span>
              </div>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
