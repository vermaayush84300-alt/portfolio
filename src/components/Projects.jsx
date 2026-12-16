import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronRight, ExternalLink, Github, X } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ProjectCard from "./ProjectCard";
import Button from "./ui/Button";

function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-panel__head">
          <div>
            <span className="modal-panel__eyebrow">
              {project.index} · {project.category}
            </span>
            <h3 className="modal-panel__title">{project.name}</h3>
            <p className="project-card__subtitle" style={{ marginBottom: 0 }}>
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            className="modal-panel__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <p className="project-card__summary">{project.summary}</p>

        <div className="modal-modules">
          {project.modules.map((mod) => (
            <div key={mod.title} className="modal-module">
              <h4>{mod.title}</h4>
              <p>{mod.detail}</p>
            </div>
          ))}
        </div>

        <ul className="project-card__highlights">
          {project.highlights.map((item, idx) => (
            <li key={idx}>
              <ChevronRight size={14} className="project-card__bullet" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="project-card__tags">
          {project.stack.map((tech) => (
            <span key={tech} className="project-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card__actions">
          {project.live && (
            <Button
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
            >
              <ExternalLink size={14} />
              Live Demo
              <ArrowUpRight size={13} className="btn__icon-move" />
            </Button>
          )}
          {project.github && (
            <Button
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
            >
              <Github size={14} />
              GitHub Repository
              <ArrowUpRight size={13} className="btn__icon-move" />
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
}

/**
 * Featured Projects section showcasing StartupPilot AI and AgriSentinel.
 */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="section section--alt" id="projects">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="// 03 · FEATURED PROJECTS"
            title="Flagship intelligent platforms engineered end-to-end."
            subtitle="Two primary full-stack AI systems combining Python and FastAPI backends, machine learning and geospatial pipelines, and modern React/Next.js interfaces."
          />
        </Reveal>

        <div className="projects__grid">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 90}>
              <ProjectCard project={project} onInspect={setSelectedProject} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
