import React from "react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

/**
 * Categorized technical skills section across 6 genuine domains from Ayush's resume,
 * without arbitrary percentage bars.
 */
export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="// 02 · TECHNICAL SKILLS"
            title="Technologies across AI/ML, data science, and full-stack engineering."
            subtitle="Core languages, machine learning libraries, backend APIs, and modern frontend tools used across academic coursework and production builds."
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
