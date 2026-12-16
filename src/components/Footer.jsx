import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { NAV_LINKS, PROFILE } from "../data/portfolioData";

/**
 * Clean professional footer aligned with Midnight Graphite — Champagne Gold.
 */
export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__brand-row">
              <span className="navbar__monogram">{PROFILE.monogram}</span>
              <span className="footer__name">{PROFILE.name}</span>
            </div>
            <p className="footer__tagline">
              AI/ML &amp; Full-Stack Developer · B.Tech CSE (ABES Engineering College)
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <span className="footer__copy">
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </span>

          <div className="footer__socials">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={15} />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email">
              <Mail size={15} />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
