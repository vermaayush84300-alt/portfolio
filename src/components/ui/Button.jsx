import React from "react";

/**
 * Reusable button/link control aligned with Midnight Graphite — Champagne Gold.
 */
export default function Button({
  variant = "primary",
  size = "md",
  href,
  download,
  target,
  rel,
  className = "",
  children,
  ...rest
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
