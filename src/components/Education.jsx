import React from "react";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

/**
 * Academic background timeline with degree, institution, CGPA/YGPA, and coursework.
 */
export default function Education() {
  return (
    <section className="section section--alt" id="education">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="// 05 · EDUCATION"
            title="Academic foundation in Computer Science and Engineering."
          />
        </Reveal>

        <div className="timeline">
          {EDUCATION.map((entry, idx) => (
            <Reveal key={entry.degree} delay={idx * 80} className="timeline__row">
              <div className="timeline__marker" aria-hidden="true">
                <GraduationCap size={18} />
              </div>
              <div className="timeline__card">
                <div className="timeline__head">
                  <div>
                    <h3 className="timeline__degree">{entry.degree}</h3>
                    <span className="timeline__school">{entry.school}</span>
                  </div>
                  <div className="timeline__meta">
                    <span className="timeline__period">{entry.period}</span>
                    <span className="timeline__status">{entry.status}</span>
                  </div>
                </div>
                {entry.detail && <p className="timeline__detail">{entry.detail}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
