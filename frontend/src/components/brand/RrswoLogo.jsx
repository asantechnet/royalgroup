import { useState } from "react";
import { useBranding } from "../../branding/brandingContext";

/**
 * Presentation-only logo that reads an already-loaded shared branding value.
 * A caller may still provide `src` for a one-off context.
 */
export default function RrswoLogo({
  alt = "Royal Group logo",
  className = "",
  imageClassName = "",
  src,
  variant = "default",
}) {
  const { branding } = useBranding();
  const [failedSources, setFailedSources] = useState([]);
  const hasSavedLogo = variant === "inverse" ? branding.hasWhiteLogo : branding.hasDarkLogo;
  const brandingSource = variant === "inverse" ? branding.whiteLogoUrl : branding.darkLogoUrl;
  const source = src ?? (hasSavedLogo ? brandingSource : null);
  const hasImageError = !source || failedSources.includes(source);

  if (hasImageError) {
    return (
      <span
        aria-label={alt}
        className={`inline-flex items-center font-heading text-lg font-extrabold tracking-tight ${
          variant === "inverse" ? "text-white" : "text-brand-primary"
        } ${className}`}
        role="img"
      >
        Royal Group
      </span>
    );
  }

  return (
    <img
      alt={alt}
      className={`block object-contain ${className} ${imageClassName}`}
      onError={() => {
        setFailedSources((sources) => (
          sources.includes(source) ? sources : [...sources, source]
        ));
      }}
      src={source}
    />
  );
}
