import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { getHomeHero } from "../../content/homeHeroApi";
import { heroMessages } from "../../content/homeHeroMessages";
import { localizedPath } from "../../lib/localizedPath";
import Skeleton from "../ui/Skeleton";
import Button from "../ui/Button";

function HeroLoading({ label }) {
  return <div role="status" className="mx-auto grid max-w-[1440px] overflow-hidden rounded-[1.5rem] bg-white lg:min-h-[34rem] lg:grid-cols-[3fr_2fr]">
    <span className="sr-only">{label}</span>
    <div className="flex flex-col justify-center px-7 py-14 sm:px-12 sm:py-20 lg:px-14 xl:px-20">
      <Skeleton className="mb-7 h-4 w-40 max-w-full" />
      <div className="flex max-w-xl flex-col gap-3">
        <Skeleton className="h-10 w-full sm:h-14" />
        <Skeleton className="h-10 w-4/5 sm:h-14" />
      </div>
      <div className="mt-6 flex max-w-xl flex-col gap-3">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-11/12" />
        <Skeleton className="h-5 w-2/3" />
      </div>
      <div className="mt-9 flex flex-wrap gap-3">
        <Skeleton className="h-12 w-36 rounded-full" />
        <Skeleton className="h-12 w-36 rounded-full" />
      </div>
    </div>
    <Skeleton className="min-h-[17rem] w-full rounded-none sm:min-h-[24rem] lg:min-h-full" />
  </div>;
}

export default function Hero({ locale }) {
  const { t } = useTranslation();
  const m = heroMessages[locale] ?? heroMessages.en;
  const [state, setState] = useState({ status: "loading", data: null });
  const [imageFailed, setImageFailed] = useState(false);
  const load = useCallback(() => {
    setState({ status: "loading", data: null });
    setImageFailed(false);
    return getHomeHero().then((data) => setState({ status: "ready", data })).catch(() => setState({ status: "error", data: null }));
  }, []);
  useEffect(() => {
    let active = true;
    getHomeHero().then((data) => { if (active) setState({ status: "ready", data }); }).catch(() => { if (active) setState({ status: "error", data: null }); });
    return () => { active = false; };
  }, []);
  const content = state.data?.translations?.[locale];
  const complete = content && [content.subtitle, content.title, content.description].every((value) => typeof value === "string" && value.trim());
  const image = state.data?.image;
  const actions = {
    en: { primary: "Products", secondary: "Contact" },
    fa: { primary: "محصولات", secondary: "تماس" },
    ps: { primary: "محصولات", secondary: "اړیکه" },
  }[locale] ?? { primary: t("hero.primaryAction"), secondary: t("hero.secondaryAction") };
  return (
    <section
      aria-labelledby={state.status === "ready" && complete ? "hero-title" : undefined}
      aria-busy={state.status === "loading"}
      className="relative isolate overflow-hidden bg-brand-primary/5 px-5 pb-6 pt-24 sm:px-8 sm:pb-8 lg:px-12 lg:pt-28"
    >
      {state.status === "loading" ? <HeroLoading label={m.loading} /> : state.status === "error" ? <div role="alert" className="py-24 text-center text-brand-primary"><p>{m.publicError}</p><Button variant="outline" onClick={() => void load()} className="mt-4">{m.retry}</Button></div> : !complete ? <p role="status" className="py-24 text-center text-brand-primary">{m.missingTranslation}</p> : <>
        <div className="mx-auto grid max-w-[1440px] overflow-hidden rounded-[1.5rem] bg-white lg:min-h-[34rem] lg:grid-cols-[3fr_2fr]">
          <div className="flex flex-col justify-center px-7 py-14 sm:px-12 sm:py-20 lg:px-14 xl:px-20">
            <p className="mb-7 flex items-center gap-3 text-xs font-bold text-brand-primary"><span className="h-2 w-2 shrink-0 rounded-full bg-brand-secondary" />{content.subtitle}</p>
            <h1 id="hero-title" className={`max-w-2xl font-heading text-[26px] font-bold leading-[1.08] tracking-tight text-[#15251b] sm:text-[38px] md:text-5xl ${locale === "fa" || locale === "ps" ? "lg:text-[3.5rem] xl:text-[4.25rem]" : "xl:text-6xl"}`}>{content.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#59665d] sm:text-lg">{content.description}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button as={Link} to={localizedPath(locale, "products")} size="none" className="min-h-12 rounded-full px-6 text-sm">{actions.primary}</Button>
              <Button as={Link} to={localizedPath(locale, "contact-us")} variant="outline" size="none" className="min-h-12 rounded-full border-brand-primary/20 px-6 text-sm">{actions.secondary}</Button>
            </div>
          </div>
          <div className="relative min-h-[17rem] overflow-hidden bg-brand-primary sm:min-h-[24rem] lg:min-h-full">
            {image && !imageFailed && <img src={image} onError={() => setImageFailed(true)} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-t from-[#102b1b]/70 via-transparent to-transparent" />
            <div aria-hidden="true" className="absolute bottom-7 start-7 h-14 w-14 rounded-full border border-white/60 sm:bottom-10 sm:start-10"><span className="absolute inset-2 rounded-full border border-white/40" /></div>
            {(!image || imageFailed) && <p role="status" className="absolute bottom-8 end-8 text-sm text-white">{m.missingImage}</p>}
          </div>
        </div>
      </>}
    </section>
  );
}
