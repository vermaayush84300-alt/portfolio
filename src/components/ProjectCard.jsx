import React from "react";
import { ExternalLink, Github } from "lucide-react";
import Button from "./ui/Button";

/**
 * Horizontal two-column project showcase card matching the reference layout.
 */
export default function ProjectCard({ project }) {
  return (
    <article className="project-showcase">
      <div className="project-showcase__content">
        <div className="project-showcase__badges">
          <span className={`project-badge project-badge--${project.categoryAccent}`}>
            {project.category}
          </span>
          <span className="project-badge project-badge--status">
            {project.status}
          </span>
        </div>

        <h3 className="project-showcase__title">{project.name}</h3>
        <p className="project-showcase__summary">{project.summary}</p>

        <div className="project-showcase__pipeline">
          <code>{project.pipeline}</code>
        </div>

        <div className="project-showcase__tags">
          {project.stack.map((tech) => (
            <span key={tech} className="project-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-showcase__actions">
          {project.live && (
            <Button
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
            >
              Open Live Portal
              <ExternalLink size={14} className="btn__icon-move" />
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
              Source Code
              <Github size={14} />
            </Button>
          )}
        </div>
      </div>

      <div className="project-showcase__media">
        <div className="project-showcase__frame">
          <img
            src={project.previewImage}
            alt={`${project.name} visual preview`}
            loading="lazy"
          />
        </div>
      </div>
    </article>
  );
}
