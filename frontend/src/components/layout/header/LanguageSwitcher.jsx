import { useEffect, useRef, useState } from "react";
import ReactCountryFlag from "react-country-flag";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { localeMetadata, supportedLocales } from "../../../config/site";
import { localizedPath } from "../../../lib/localizedPath";
import Button from "../../ui/Button";

export default function LanguageSwitcher({ compact = false, locale, slug, onNavigate, light = false }) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [alignEnd, setAlignEnd] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  function updateAlignment() {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const menuWidth = 192;
    const viewportPadding = 16;
    const isRtl = document.documentElement.dir === "rtl";
    const startWouldOverflow = isRtl
      ? rect.right - menuWidth < viewportPadding
      : rect.left + menuWidth > window.innerWidth - viewportPadding;

    setAlignEnd(startWouldOverflow);
  }

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (!menuRef.current?.contains(event.target)) setIsOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    window.addEventListener("resize", updateAlignment);
    return () => window.removeEventListener("resize", updateAlignment);
  }, [isOpen]);

  const currentLanguage = {
    code: locale,
    label: t(`languages.${locale}`),
    flag: localeMetadata[locale].flag,
  };
  const triggerColor = light
    ? "border-brand-primary/10 bg-[#f5f8f3] text-brand-primary hover:border-brand-primary/25 hover:bg-brand-primary/10"
    : "border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10";

  return (
    <div ref={menuRef} className="relative">
      <Button
        aria-label={t("languageMenu")}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => {
          if (!isOpen) updateAlignment();
          setIsOpen((open) => !open);
        }}
        ref={triggerRef}
        className={`flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary ${compact ? "lg:text-sm" : "lg:text-base"} ${triggerColor}`}
        size="none"
        variant="unstyled"
      >
        <ReactCountryFlag
          countryCode={currentLanguage.flag}
          svg
          aria-label=""
          className="size-6 rounded-full object-cover lg:size-5"
        />
        <span className="hidden lg:inline">{currentLanguage.label}</span>
        <ChevronDown className={`size-3.5 transition-transform lg:size-4 ${isOpen ? "rotate-180" : ""}`} />
      </Button>

      <div
        role="menu"
        aria-label={t("languageMenu")}
        className={`ui-popover absolute top-[calc(100%+0.65rem)] z-50 w-48 max-w-[calc(100vw-2rem)] rounded-2xl border border-brand-primary/10 bg-white p-2 shadow-card ${alignEnd ? "start-auto end-0" : "start-0 end-auto"} xl:start-auto xl:end-0 ${
          isOpen ? "ui-popover--open" : "ui-popover--closed"
        }`}
      >
        {supportedLocales.map((language) => {
          const isCurrent = language === locale;
          return (
            <Button
              key={language}
              role="menuitem"
              onClick={() => {
                setIsOpen(false);
                onNavigate(localizedPath(language, slug));
              }}
              className={`flex w-full items-center gap-3 rounded-md px-3 py-3 text-start text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-secondary ${
                isCurrent
                  ? "bg-brand-primary/10 text-brand-primary"
                  : "text-ink hover:bg-brand-primary/5 hover:text-brand-primary"
              }`}
              size="none"
              variant="unstyled"
            >
              <ReactCountryFlag
                countryCode={localeMetadata[language].flag}
                svg
                aria-label=""
                className="size-4 rounded-full object-cover lg:size-[1.125rem]"
              />
              <span className="flex-1">{t(`languages.${language}`)}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
