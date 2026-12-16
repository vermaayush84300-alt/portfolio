import React from "react";
import { GraduationCap, MapPin, Cpu, Code2 } from "lucide-react";
import { ABOUT_CONTENT, PROFILE } from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

/**
 * Two-column About section covering education overview, AI/ML & SWE interests,
 * and an elevated technical profile information card.
 */
export default function About() {
  const { eyebrow, title, paragraphs, profileCard } = ABOUT_CONTENT;

  return (
    <section className="section section--alt" id="about">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} />
        </Reveal>

        <div className="about__grid">
          <Reveal delay={80}>
            <div className="about__prose">
              {paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="about__facts">
              <div className="about-fact">
                <MapPin size={16} className="about-fact__icon" />
                <span>
                  <strong>Location:</strong> {PROFILE.location}
                </span>
              </div>
              <div className="about-fact">
                <GraduationCap size={16} className="about-fact__icon" />
                <span>
                  <strong>CGPA:</strong> {PROFILE.cgpa} (AKTU)
                </span>
              </div>
              <div className="about-fact">
                <Cpu size={16} className="about-fact__icon" />
                <span>
                  <strong>AI/ML Focus:</strong> Multi-Agent &amp; Geospatial ML
                </span>
              </div>
              <div className="about-fact">
                <Code2 size={16} className="about-fact__icon" />
                <span>
                  <strong>Engineering:</strong> FastAPI, React.js &amp; Next.js
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="about-card">
              <div className="about-card__head">
                <span className="about-card__code">{profileCard.code}</span>
                <span className="status-dot" aria-hidden="true" />
              </div>
              <h3 className="about-card__title">{profileCard.heading}</h3>
              <div className="about-card__list">
                {profileCard.items.map((item) => (
                  <div key={item.label} className="about-card__item">
                    <span className="about-card__item-label">{item.label}</span>
                    <p className="about-card__item-value">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
