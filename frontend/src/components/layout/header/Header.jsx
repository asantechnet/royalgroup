import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { navigationItems } from "../../../config/site";
import { localizedPath } from "../../../lib/localizedPath";
import LanguageSwitcher from "./LanguageSwitcher";
import NavigationDropdown from "./NavigationDropdown";
import IconButton from "../../ui/IconButton";
import RrswoLogo from "../../brand/RrswoLogo";

export default function Header({ locale, slug }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const hasSolidHeader = true;

  useEffect(() => {
    let previousScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 16 || currentScrollY < previousScrollY) {
        setIsHeaderVisible(true);
      } else if (currentScrollY > previousScrollY && !isMenuOpen) {
        setIsHeaderVisible(false);
      }
      previousScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    if (isMenuOpen) document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  const linkClass = (active) =>
    `rounded-md px-4 py-2.5 text-sm font-semibold lg:text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary ${active ? "bg-brand-primary/10 text-brand-primary" : "text-ink hover:bg-brand-primary/5 hover:text-brand-primary"}`;

  const mobileLinkClass = (active) =>
    `flex min-h-14 w-full items-center justify-between border-b border-brand-primary/10 px-2 text-start text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-secondary ${active ? "text-brand-primary" : "text-ink hover:text-brand-primary"}`;

  const isActiveSection = (item) =>
    item.children ? item.children.some((child) => slug === child.slug || slug.startsWith(`${child.slug}/`)) :
    slug === item.slug || (item.slug !== "" && slug.startsWith(`${item.slug}/`));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b border-brand-primary/10 bg-white transition-transform duration-300 motion-reduce:transition-none ${isHeaderVisible || isMenuOpen ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="px-5 sm:px-8 lg:px-12"><div className="relative mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-6 lg:h-[5.5rem]">
        <Link
          to={localizedPath(locale)}
          aria-label="Royal Group home"
          className="absolute left-1/2 -translate-x-1/2 shrink-0 xl:static xl:translate-x-0"
        >
          <RrswoLogo
            className="h-10 w-auto transition-opacity duration-300 sm:h-11 lg:h-12"
            variant={hasSolidHeader ? "default" : "inverse"}
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          {navigationItems.map((item) => item.children ? (
            <NavigationDropdown key={item.key} item={item} locale={locale} slug={slug} active={isActiveSection(item)} triggerClassName={`${linkClass(isActiveSection(item))} inline-flex items-center gap-1`} />
          ) : <Link key={item.key} to={localizedPath(locale, item.slug)} aria-current={isActiveSection(item) ? (slug === item.slug ? "page" : "location") : undefined} className={linkClass(isActiveSection(item))}>{t(`navigation.${item.key}`)}</Link>)}

        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <LanguageSwitcher
            locale={locale}
            slug={slug}
            onNavigate={navigate}
            light={hasSolidHeader}
          />
        </div>

        <div className="order-first flex items-center xl:hidden">
          <LanguageSwitcher
            locale={locale}
            slug={slug}
            onNavigate={navigate}
            light={hasSolidHeader}
          />
        </div>
        <div className="flex items-center xl:hidden">
          <IconButton
            aria-label={t("menu.open")}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(true)}
            className={`group grid size-11 cursor-pointer place-items-center rounded-md border transition-all duration-300 ease-out ${
              hasSolidHeader
                ? "border-brand-primary/15 text-brand-primary hover:border-brand-secondary hover:bg-brand-secondary/10"
                : "border-white/30 text-white hover:border-white hover:bg-white/10"
            }`}
            size="none"
            variant="unstyled"
          >
            <span
              className="flex w-5 flex-col items-end gap-1"
              aria-hidden="true"
            >
              <span className="h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out group-hover:w-3" />
              <span className="h-0.5 w-3 rounded-full bg-current transition-all duration-300 ease-out group-hover:w-5" />
              <span className="h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out group-hover:w-3" />
            </span>
          </IconButton>
        </div>
      </div></div>

      <div
        className={`fixed inset-0 z-40 bg-[#14231a]/45 backdrop-blur-sm transition-opacity motion-reduce:transition-none xl:hidden ${
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsMenuOpen(false)}
      />
      <aside
        inert={!isMenuOpen}
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 end-0 z-50 flex w-[min(25rem,90vw)] flex-col bg-[#f8faf6] px-6 shadow-2xl transition-transform duration-300 motion-reduce:transition-none sm:px-8 xl:hidden ${
          isMenuOpen
            ? "translate-x-0"
            : "translate-x-full rtl:-translate-x-full"
        }`}
      >
        <div className="flex h-24 shrink-0 items-center justify-between border-b border-brand-primary/10">
          <RrswoLogo className="h-10 w-auto" />
          <IconButton
            aria-label={t("menu.close")}
            onClick={() => setIsMenuOpen(false)}
            className="grid size-11 place-items-center rounded-full border border-brand-primary/15 text-brand-primary transition hover:bg-brand-primary/5"
            size="none"
            variant="unstyled"
          >
            <X className="size-6" />
          </IconButton>
        </div>
        <nav
          className="ui-popover-scroll flex flex-col overflow-y-auto py-6"
          aria-label="Mobile primary navigation"
        >
          {navigationItems.map((item) => item.children ? (
            <NavigationDropdown key={`${item.key}-${isMenuOpen}`} item={item} locale={locale} slug={slug} mobile active={isActiveSection(item)} onNavigate={() => setIsMenuOpen(false)} triggerClassName={mobileLinkClass(isActiveSection(item))} />
          ) : <Link key={item.key} to={localizedPath(locale, item.slug)} aria-current={isActiveSection(item) ? (slug === item.slug ? "page" : "location") : undefined} onClick={() => setIsMenuOpen(false)} className={mobileLinkClass(isActiveSection(item))}>{t(`navigation.${item.key}`)}{isActiveSection(item) && <span aria-hidden="true" className="size-2 rounded-full bg-brand-secondary" />}</Link>)}

        </nav>
      </aside>
    </header>
  );
}
