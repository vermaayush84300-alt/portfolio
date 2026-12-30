import React, { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE, RESUME_FILENAME, RESUME_URL } from "../data/portfolioData";
import Button from "./ui/Button";

/**
 * Sticky responsive navigation bar with transparent-to-blur scroll transition
 * and active section tracking.
 */
export default function Navbar({ activeSection, scrolled, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <button
          type="button"
          className="navbar__brand"
          onClick={() => handleSelect("home")}
          aria-label="Go to Home"
        >
          <span className="navbar__monogram">{PROFILE.monogram}</span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">{PROFILE.name}</span>
            <span className="navbar__brand-role">AI/ML &amp; Full-Stack Dev</span>
          </span>
        </button>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSelect(link.id)}
                className={`navbar__link ${isActive ? "navbar__link--active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
                <span className="navbar__link-indicator" aria-hidden="true" />
              </button>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <Button
            href={RESUME_URL}
            download={RESUME_FILENAME}
            variant="primary"
            size="sm"
            className="navbar__resume"
          >
            <Download size={14} className="btn__icon-down" />
            Resume
          </Button>

          <button
            type="button"
            className="navbar__burger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="navbar__mobile" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSelect(link.id)}
                className={`navbar__mobile-link ${isActive ? "navbar__mobile-link--active" : ""}`}
              >
                <span>{link.label}</span>
              </button>
            );
          })}
          <Button
            href={RESUME_URL}
            download={RESUME_FILENAME}
            variant="primary"
            size="md"
            className="navbar__mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            <Download size={15} />
            Download Resume
          </Button>
        </nav>
      )}
    </header>
  );
}
