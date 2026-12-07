import { pageBySlug, supportedLocales } from "../config/site";

export function parseLocalizedPath(pathname) {
  const segments = pathname.split("/").filter(Boolean);
  const locale = supportedLocales.includes(segments[0]) ? segments.shift() : "en";
  const slug = segments.join("/");
  const dashboardPath = segments[0] === "dashboard" ? segments.slice(1).join("/") : null;
  const productSegments = slug.split("/");
  const blogSegments = slug.split("/");
  const jobSegments = slug.split("/");
  const productSlug = productSegments[0] === "products" && productSegments.length === 2
    ? productSegments[1]
    : null;
  const blogSlug = blogSegments[0] === "blog" && blogSegments.length === 2
    ? blogSegments[1]
    : null;
  const jobSlug = jobSegments[0] === "jobs" && jobSegments.length === 2
    ? jobSegments[1]
    : null;

  return {
    locale,
    slug,
    dashboardPath,
    page: productSlug ? pageBySlug.products : blogSlug ? pageBySlug.blog : jobSlug ? pageBySlug.jobs : pageBySlug[slug] ?? null,
    productSlug,
    blogSlug,
    jobSlug,
  };
}

export function localizedPath(locale, slug = "") {
  const suffix = slug ? `/${slug}` : "";

  return locale === "en" ? suffix || "/" : `/${locale}${suffix || "/"}`;
}
