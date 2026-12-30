import React from "react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

/**
 * 4-column Technical Arsenal matching the reference layout.
 */
export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="// 02 · SKILLS & TOOLING"
            title="Technical Arsenal"
          />
        </Reveal>

        <div className="arsenal__grid">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = category.icon;
            return (
              <Reveal key={category.id} delay={idx * 60}>
                <article className={`arsenal-card arsenal-card--${category.accent}`}>
                  <div className="arsenal-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="arsenal-card__title">{category.title}</h3>
                  <ul className="arsenal-card__list">
                    {category.items.map((item) => (
                      <li key={item.name} className="arsenal-card__row">
                        <span className="arsenal-card__name">{item.name}</span>
                        <span className="arsenal-card__detail">{item.detail}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
