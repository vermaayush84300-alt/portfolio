import React, { useState } from "react";
import { ArrowUpRight, ChevronRight, ExternalLink, Eye, Github } from "lucide-react";
import Button from "./ui/Button";

/**
 * Unified flagship project showcase card following Midnight Graphite — Champagne Gold.
 */
export default function ProjectCard({ project, onInspect }) {
  const previewNodes = project.modules.map((module, index) => ({
    tag: project.previewType === "startuppilot"
      ? ["AGENT 01", "AGENT 02", "NEXT.JS UI"][index]
      : ["SENTINEL-2", "MODULE", "FASTAPI + REACT"][index],
    title: project.previewType === "startuppilot"
      ? ["Market & Competitor", "Financial & Risk", "Pitch & Roadmap"][index]
      : ["GEE Imagery", "Drought & Stress", "Crop Dashboard"][index],
    detail: module.detail,
  }));
  const [activeNode, setActiveNode] = useState(0);

  return (
    <article className="project-card">
      <div className="project-preview">
        <div className="project-preview__grid" aria-hidden="true" />
        <div className="project-preview__top">
          <span className="project-preview__index">{project.index}</span>
          <span className="project-preview__status">
            <span className="status-dot" aria-hidden="true" />
            {project.status}
          </span>
        </div>

        <div className="project-preview__canvas" aria-label={`${project.name} architecture preview`}>
          <div className="preview-pipeline">
            {previewNodes.map((node, index) => (
              <button
                type="button"
                key={node.tag}
                className={`preview-node${activeNode === index ? " preview-node--active" : ""}`}
                onClick={() => setActiveNode(index)}
                aria-pressed={activeNode === index}
                aria-label={`${node.title}: show module details`}
              >
                <span className="preview-node__tag">{node.tag}</span>
                <span className="preview-node__title">{node.title}</span>
              </button>
            ))}
          </div>
          <p key={activeNode} className="preview-detail" aria-live="polite">
            <span className="preview-detail__indicator" aria-hidden="true" />
            {previewNodes[activeNode].detail}
          </p>
        </div>

        <div className="project-preview__footer">
          <span>SYSTEM ARCHITECTURE PREVIEW</span>
          <span>{project.stack.slice(0, 3).join(" · ")}</span>
        </div>
      </div>

      <div className="project-card__body">
        <span className="project-card__category">{project.category}</span>
        <h3 className="project-card__title">{project.name}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__summary">{project.summary}</p>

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
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onInspect(project)}
          >
            <Eye size={14} />
            View Project
          </Button>
          {project.github && (
            <Button
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="sm"
            >
              <Github size={14} />
              GitHub
              <ArrowUpRight size={13} className="btn__icon-move" />
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
