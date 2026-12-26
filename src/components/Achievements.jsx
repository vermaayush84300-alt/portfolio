import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Award, CheckCircle2, ExternalLink, Eye, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATES,
} from "../data/portfolioData";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";

function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cert, onClose]);

  if (!cert) return null;

  return createPortal(
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={cert.title}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-panel__head">
          <div>
            <span className="modal-panel__eyebrow">
              <CheckCircle2 size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
              {cert.badge}
            </span>
            <h3 className="modal-panel__title">{cert.title}</h3>
            <p className="project-card__subtitle" style={{ marginBottom: 0 }}>
              Issued by {cert.issuer}
            </p>
          </div>
          <button
            type="button"
            className="modal-panel__close"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            <X size={18} />
          </button>
        </div>

        <p className="project-card__summary">{cert.description}</p>

        <div className="cert-modal__images">
          {cert.image && (
            <div className="cert-modal__img-wrap">
              <img src={cert.image} alt={cert.title} />
            </div>
          )}
          {cert.image2 && (
            <div className="cert-modal__img-wrap">
              <img src={cert.image2} alt={`${cert.title} Part 2`} />
            </div>
          )}
        </div>

        {cert.verifyUrl && (
          <div className="project-card__actions" style={{ marginTop: 18 }}>
            <Button
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
            >
              <ExternalLink size={14} />
              Verify Credential
              <ArrowUpRight size={13} className="btn__icon-move" />
            </Button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

/**
 * Achievements and certifications from the portfolio resume.
 */
export default function Achievements() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section className="section" id="achievements">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="// 04 · ACHIEVEMENTS"
            title="Programming, hackathons, and professional learning."
            subtitle="Highlights from competitive programming, campus leadership, project work, and completed training."
          />
        </Reveal>

        <div className="achievements-strip">
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 70}>
              <div className="achievement-card">
                <span className="achievement-card__metric">{item.metric}</span>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="cert__subheading">Certifications &amp; Training</h3>
        </Reveal>

        <div className="cert__grid">
          {CERTIFICATES.map((cert, idx) => {
            const hasImage = Boolean(cert.image);
            return (
              <Reveal key={cert.title} delay={idx * 60}>
                {hasImage ? (
                  <button
                    type="button"
                    className="cert-card cert-card--interactive"
                    onClick={() => setActiveCert(cert)}
                    aria-label={`Inspect certificate: ${cert.title}`}
                    style={{ width: "100%" }}
                  >
                    <div className="cert-card__top">
                      <span className="cert-card__icon" aria-hidden="true">
                        <Award size={18} />
                      </span>
                      <span className="cert-card__badge">{cert.badge}</span>
                    </div>
                    <h4 className="cert-card__title">{cert.title}</h4>
                    <span className="cert-card__issuer">{cert.issuer}</span>
                    <span className="cert-card__year">Completed</span>
                    <span className="cert-card__footer">
                      <Eye size={14} /> Inspect Certificate <ArrowUpRight size={13} />
                    </span>
                  </button>
                ) : (
                  <div className="cert-card">
                    <div className="cert-card__top">
                      <span className="cert-card__icon" aria-hidden="true">
                        <Award size={18} />
                      </span>
                      <span className="cert-card__badge">{cert.badge}</span>
                    </div>
                    <h4 className="cert-card__title">{cert.title}</h4>
                    <span className="cert-card__issuer">{cert.issuer}</span>
                    <span className="cert-card__year">Completed</span>
                    <span className="cert-card__footer cert-card__footer--muted">
                      Listed on Resume
                    </span>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>

      <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}
