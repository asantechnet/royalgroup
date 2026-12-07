import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { localizedPath } from "../../../lib/localizedPath";
import Button from "../../ui/Button";

export default function NavigationDropdown({ item, locale, slug, mobile = false, active = false, triggerClassName = "", onNavigate }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { hash } = useLocation();
  const contentId = useId();

  function closeOnBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      event.currentTarget.querySelector("button")?.focus();
    }
  }

  return (
    <div
      className={mobile ? "min-w-0" : "relative"}
      onMouseEnter={mobile ? undefined : () => setOpen(true)}
      onMouseLeave={mobile ? undefined : () => setOpen(false)}
      onBlur={closeOnBlur}
      onKeyDown={handleKeyDown}
    >
      <Button
        aria-controls={contentId}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={triggerClassName}
        size="none"
        variant="unstyled"
      >
        {t(`navigation.${item.key}`)}
        <ChevronDown aria-hidden="true" className={`size-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
      </Button>
      <div
        id={contentId}
        aria-hidden={!open}
        inert={!open}
        className={mobile
          ? `grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`
          : `absolute start-0 top-full z-50 w-64 pt-2 transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
      >
        <div className={mobile
          ? "min-h-0 overflow-hidden"
          : "overflow-hidden rounded-2xl border border-brand-primary/10 bg-white p-2 text-ink shadow-[0_16px_45px_rgba(20,45,28,0.12)]"}>
          <div className={mobile ? "ms-2 my-3 space-y-1 border-s border-brand-primary/15 ps-4" : "space-y-1"}>
            {item.children.map((child) => (
              <Link
                key={child.key}
                to={`${localizedPath(locale, child.slug)}${child.hash ?? ""}`}
                aria-current={slug === child.slug && hash === (child.hash ?? "") ? "page" : undefined}
                onClick={() => { setOpen(false); onNavigate?.(); }}
                className={`flex min-h-11 items-center rounded-md px-4 py-2.5 text-start text-sm font-semibold transition-colors hover:bg-brand-primary/5 hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-secondary ${active && slug === child.slug && hash === (child.hash ?? "") ? "bg-brand-primary/10 text-brand-primary" : "text-ink"}`}
              >
                <span>{t(`navigation.${child.key}`)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
