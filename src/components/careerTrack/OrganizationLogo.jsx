import React, { useState } from "react";

/**
 * Renders an organization's official logo inside a padded frame so there is
 * always clean breathing room between the logo image and the border.
 * Falls back to a high-contrast monogram badge if the image cannot load.
 */
const OrganizationLogo = ({
  name,
  logo,
  accentColor = "#BCA8D6",
  size = "md",
}) => {
  const [hasError, setHasError] = useState(false);

  const safeName = name || "";
  const initials = safeName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  const frameClass =
    size === "lg" ? "ct-logo-frame ct-logo-frame--lg" : "ct-logo-frame";

  return (
    <div className={frameClass}>
      {!hasError && logo ? (
        <img
          src={logo}
          alt={`${name} official logo`}
          className="ct-logo-img"
          loading="lazy"
          onError={() => setHasError(true)}
        />
      ) : (
        <div
          className="ct-logo-fallback"
          style={{ backgroundColor: accentColor }}
          aria-hidden="true"
        >
          {initials}
        </div>
      )}
    </div>
  );
};

export default OrganizationLogo;
