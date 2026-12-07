import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Skeleton from "../ui/Skeleton";
import useAboutContent from "../../content/useAboutContent";
import { localizedPath } from "../../lib/localizedPath";
import Button from "../ui/Button";

export default function AboutSection({ locale }) {
  const { t } = useTranslation();
  const benefits = t("aboutSection.benefits", { returnObjects: true });
  const { status, data } = useAboutContent();
  const saved = data?.translations?.[locale]?.home;
  const missingTranslation = Boolean(data?.translations) && !saved;
  const paragraph = saved?.paragraph ?? (missingTranslation ? "" : t("aboutSection.paragraph"));
  const image = data?.images?.home;
  const notice = locale === "fa" ? "محتوای این زبان در دسترس نیست." : locale === "ps" ? "د دې ژبې منځپانګه نشته." : "Content is unavailable in this language.";
  const errorNotice = locale === "fa" ? "نمایش محتوای ذخیره‌شده ممکن نشد؛ محتوای پیش‌فرض نشان داده می‌شود." : locale === "ps" ? "خوندي منځپانګه پورته نه شوه؛ اصلي منځپانګه ښودل کېږي." : "Saved content could not be loaded; showing the original content.";

  if (status !== "loading" && !saved) return null;

  return (
    <section id="about" aria-labelledby="about-title" className="bg-brand-primary/5 px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[1.5rem] bg-white lg:grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[18rem] overflow-hidden bg-brand-primary sm:min-h-[26rem] lg:min-h-full">
          {status === "loading" ? <Skeleton className="absolute inset-0 size-full rounded-none" /> : image && <img src={image} alt={t("aboutSection.imageAlt")} className="absolute inset-0 size-full object-cover" />}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div aria-hidden="true" className="absolute bottom-7 start-7 h-14 w-14 border-s-2 border-b-2 border-white/80 sm:bottom-10 sm:start-10" />
        </div>
        <div className="flex flex-col justify-center px-7 py-12 sm:px-12 sm:py-16 lg:px-14 xl:px-20">
          {status === "error" && <p role="alert" className="mb-3 text-sm text-muted">{errorNotice}</p>}
          {missingTranslation && <p role="status" className="mb-3 text-sm text-muted">{notice}</p>}
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand-secondary" />
            {t("aboutSection.eyebrow")}
          </p>
          <h2
            id="about-title"
            className="mt-5 max-w-2xl font-heading text-3xl font-bold leading-[1.15] tracking-tight text-[#15251b] sm:text-4xl xl:text-5xl"
          >
            {status === "loading" ? <Skeleton className="h-10 w-3/4" /> : saved?.title ?? (missingTranslation ? "" : t("aboutSection.title"))}
          </h2>
          <div className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            {status === "loading" ? <div className="space-y-3" aria-hidden="true"><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-4/5" /></div> : <p className="whitespace-pre-line">{paragraph}</p>}
          </div>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2" role="list">
            {(status === "loading" ? ["", "", "", ""] : saved?.benefits ?? (missingTranslation ? [] : benefits)).map((benefit, index) => (
              <li key={index} className="flex min-h-12 items-center gap-3 border-t border-brand-primary/10 py-3 text-sm font-semibold text-ink sm:text-base">
                {status === "loading" ? <Skeleton className="size-2 shrink-0 rounded-full" /> : <span className="size-1.5 shrink-0 rounded-full bg-brand-secondary" aria-hidden="true" />}
                <span>{status === "loading" ? <Skeleton className="h-5 w-24" /> : benefit}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8"><Button as={Link} to={localizedPath(locale, "about-us")} size="lg" endIcon={<ArrowUpRight className="size-4 rtl:rotate-270" />}>{t("navigation.about")}</Button></div>
        </div>
      </div>
    </section>
  );
}
