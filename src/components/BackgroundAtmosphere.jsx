import React from "react";

/**
 * Restrained Midnight Graphite background atmosphere: subtle geometric grid,
 * muted graphite texture, and soft radial lighting.
 */
export default function BackgroundAtmosphere() {
  return (
    <div className="bg-atmosphere" aria-hidden="true">
      <div className="bg-atmosphere__texture" />
      <div className="bg-atmosphere__grid" />
      <div className="bg-atmosphere__radial" />
    </div>
  );
}
