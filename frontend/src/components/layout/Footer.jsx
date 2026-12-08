import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { footerContent } from "../../content/footerContent";
import { pageBySlug } from "../../config/site";
import { localizedPath } from "../../lib/localizedPath";
import { phoneDigits, socialNetworks, useFooterSettings } from "../../content/footerSettingsContext";
import Skeleton from "../ui/Skeleton";
import RrswoLogo from "../brand/RrswoLogo";

const exploreLinks = [pageBySlug[""], pageBySlug["about-us"], pageBySlug["projects/completed"], pageBySlug["projects/ongoing"]];
const quickLinks = [pageBySlug.products, pageBySlug.blog, pageBySlug.jobs, pageBySlug["contact-us"]];

function FooterLinks({ items, locale }) {
  const { t } = useTranslation();

  return (
    <ul className="space-y-3 text-sm sm:text-base">
      {items.map((item) => (
        <li key={item.key}>
          <Link
            className="text-muted transition-colors duration-200 hover:text-brand-primary"
            to={localizedPath(locale, item.slug)}
          >
            {t(`navigation.${item.key}`)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer({ locale }) {
  const content = footerContent[locale] ?? footerContent.en;
  const { t } = useTranslation();
  const { settings, status } = useFooterSettings();
  return (
    <footer className="bg-brand-primary/5 px-5 pb-6 pt-10 sm:px-8 sm:pt-12 lg:px-12 lg:pt-14">
      <div className="mx-auto max-w-7xl">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
        <div className="flex max-w-xl flex-col items-start gap-4">
          <Link aria-label="Royal Group home" to={localizedPath(locale)}>
            <RrswoLogo className="w-32 xl:w-36" />
          </Link>
          <p className="max-w-md text-base leading-7 text-muted">
            {status === "loading" ? <Skeleton className="inline-block h-6 w-64 max-w-full" /> : status === "error" && !settings ? <span role="status">{locale === "en" ? "Footer information could not be loaded." : locale === "fa" ? "اطلاعات پاورقی بارگذاری نشد." : "د پاورقۍ معلومات پورته نه شول."}</span> : settings?.translations?.[locale]?.description}
          </p>
          {(settings?.phone || settings?.email || settings?.translations?.[locale]?.address) && (
            <div className="flex flex-col gap-2 text-sm text-ink">
              {settings.phone && (
                <p>{t("contact.ways.phoneTitle")}: {" "}<a className="text-brand-primary hover:underline" dir="ltr" href={`tel:+${phoneDigits(settings.phone)}`}>{settings.phone}</a></p>
              )}
              {settings.email && (
                <p>{t("contact.ways.emailTitle")}: {" "}<a className="break-all text-brand-primary hover:underline" dir="ltr" href={`mailto:${settings.email}`}>{settings.email}</a></p>
              )}
              {settings?.translations?.[locale]?.address && <p>{t("contact.ways.addressTitle")}: {settings.translations[locale].address}</p>}
            </div>
          )}
        </div>

        <div className="border-t border-brand-primary/15 pt-6 lg:border-s lg:border-t-0 lg:ps-16 lg:pt-0">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-brand-primary">{content.exploreTitle}</h2>
              <FooterLinks items={exploreLinks} locale={locale} />
            </div>
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-brand-primary">{content.quickLinksTitle}</h2>
              <FooterLinks items={quickLinks} locale={locale} />
            </div>
          </div>
          <ul aria-busy={status === "loading"} className="mt-8 flex min-h-8 items-center gap-2 text-white">
            {status === "loading" && <li><Skeleton className="h-8 w-32" /></li>}
            {socialNetworks.filter(({ key }) => settings?.[key]).map(({ key, label, iconUrl }) => (
              <li
                className="group rounded-lg bg-brand-primary p-2.5 transition-colors duration-200 hover:bg-brand-secondary"
                key={label}
              >
                <a
                  aria-label={label}
                  className="block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2"
                  href={settings[key]}
                  target="_blank" rel="noopener noreferrer"
                >
                  <img
                    alt=""
                    className="size-[1.125rem]"
                    height="18"
                    src={iconUrl}
                    width="18"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <hr className="mt-8 border-brand-primary/15" />

      <div className="flex flex-col items-center justify-between gap-2 pt-5 text-center text-xs text-muted sm:text-sm md:flex-row md:text-start">
        <p>
          © {new Date().getFullYear()} {content.rrswo}. {content.copyright}
        </p>
        <p>
          {content.developedBy}{" "}
          <a
            className="font-semibold text-brand-primary underline decoration-brand-secondary/0 underline-offset-4 transition-all duration-200 hover:text-brand-secondary hover:decoration-brand-secondary focus:outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-brand-secondary"
            href="https://asantech.net"
            rel="noreferrer"
            target="_blank"
          >
            Asan Tech
          </a>
        </p>
      </div>
      </div>
    </footer>
  );
}
