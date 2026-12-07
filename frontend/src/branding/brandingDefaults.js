const defaultFaviconUrl = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%230e2366'/%3E%3Ctext x='32' y='43' fill='white' text-anchor='middle' font-family='sans-serif' font-weight='bold' font-size='26'%3ERG%3C/text%3E%3C/svg%3E";
import { assetUrl } from "../config/site";

export const DEFAULT_PRIMARY_COLOR = "#0e2366";
export const DEFAULT_SECONDARY_COLOR = "#6688ee";

export const defaultBranding = Object.freeze({
  primaryColor: DEFAULT_PRIMARY_COLOR,
  secondaryColor: DEFAULT_SECONDARY_COLOR,
  darkLogoUrl: assetUrl("media/logo.png"),
  whiteLogoUrl: assetUrl("media/logo-white.png"),
  faviconUrl: defaultFaviconUrl,
  hasDarkLogo: false,
  hasWhiteLogo: false,
  hasFavicon: false,
  darkLogoMediaId: null,
  whiteLogoMediaId: null,
  faviconMediaId: null,
});

export function isHexColor(value) {
  return /^#[0-9a-fA-F]{6}$/.test(value ?? "");
}

export function toBrandingSettings(data = {}) {
  return {
    primaryColor: isHexColor(data.primary_color)
      ? data.primary_color.toLowerCase()
      : defaultBranding.primaryColor,
    secondaryColor: isHexColor(data.secondary_color)
      ? data.secondary_color.toLowerCase()
      : defaultBranding.secondaryColor,
    darkLogoUrl: data.dark_logo_url || defaultBranding.darkLogoUrl,
    whiteLogoUrl: data.white_logo_url || defaultBranding.whiteLogoUrl,
    faviconUrl: data.favicon_url || defaultBranding.faviconUrl,
    hasDarkLogo: Boolean(data.dark_logo_url),
    hasWhiteLogo: Boolean(data.white_logo_url),
    hasFavicon: Boolean(data.favicon_url),
    darkLogoMediaId: data.dark_logo_media_id ?? null,
    whiteLogoMediaId: data.white_logo_media_id ?? null,
    faviconMediaId: data.favicon_media_id ?? null,
  };
}
