import React from "react";

/**
 * Light background with a subtle grid, texture, and soft radial lighting.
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
