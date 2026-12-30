import React from "react";
import { PROJECTS } from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ProjectCard from "./ProjectCard";

/**
 * Featured projects stacked in horizontal two-column showcase cards.
 */
export default function Projects() {
  return (
    <section className="section section--alt" id="projects">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="// 01 · FEATURED PROJECTS"
            title="Engineering Projects"
            subtitle="Three full-stack AI, geospatial, and multi-agent systems deployed end-to-end."
          />
        </Reveal>

        <div className="projects__stack">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
