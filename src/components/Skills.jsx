import React from "react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

/**
 * Technical skills grouped by domain from the resume.
 */
export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="// 02 · TECHNICAL SKILLS"
            title="Technical skills across AI, geospatial analysis, and web development."
            subtitle="Languages, web technologies, databases, AI tools, and fundamentals from my coursework and projects."
          />
        </Reveal>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = category.icon;
            return (
              <Reveal key={category.id} delay={idx * 60}>
                <article className="skill-card">
                  <div className="skill-card__top">
                    <div className="skill-card__icon" aria-hidden="true">
                      <Icon size={18} />
                    </div>
                    <span className="skill-card__num">{category.number}</span>
                  </div>
                  <h3 className="skill-card__title">{category.title}</h3>
                  <div className="skill-card__items">
                    {category.items.map((item) => (
                      <span key={item} className="skill-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
