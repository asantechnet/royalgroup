import { ChevronRight, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { localizedPath } from "../../lib/localizedPath";

export default function Breadcrumb({ locale, page, detailTitle, detailCategory }) {
  const { t } = useTranslation();
  const homePath = localizedPath(locale);
  const pageTitle = detailTitle ?? t(`navigation.${page.key}`);
  const breadcrumbTitle = detailCategory ?? pageTitle;
  const pagePath = localizedPath(locale, page.slug);

  return (
    <section
      aria-labelledby="breadcrumb-title"
      className="mt-[4.75rem] bg-brand-primary/5 px-5 py-8 sm:px-8 sm:py-10 lg:mt-[5.5rem] lg:px-12"
    >
      <div className="mx-auto w-full max-w-7xl text-center">
        <nav aria-label="Breadcrumb">
          <ol className="flex max-w-full flex-wrap items-center justify-center gap-2 text-sm font-semibold text-muted">
            <li>
              <Link to={homePath} className="inline-flex items-center gap-1.5 transition hover:text-brand-primary">
                <Home className="size-4" aria-hidden="true" />
                {t("navigation.home")}
              </Link>
            </li>
            {detailTitle && <li className="inline-flex items-center gap-2"><ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" /><Link className="transition hover:text-brand-primary" to={pagePath}>{t(`navigation.${page.key}`)}</Link></li>}
            <li className="inline-flex min-w-0 items-center gap-2" aria-current="page">
              <ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              <span className="break-words text-brand-primary">{breadcrumbTitle}</span>
            </li>
          </ol>
        </nav>
        <h1 id="breadcrumb-title" className="mt-4 break-words font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl xl:text-4xl">
          {pageTitle}
        </h1>
      </div>
    </section>
  );
}
