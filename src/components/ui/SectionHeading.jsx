import React from "react";

/**
 * Standardized section header with JetBrains Mono eyebrow, gold rule, and Space Grotesk title.
 */
export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="section-heading__eyebrow">
        <span className="section-heading__rule" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
}
