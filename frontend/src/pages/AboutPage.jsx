import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { aboutPageContent } from "../content/aboutPageContent";
import useAboutContent from "../content/useAboutContent";
import Skeleton from "../components/ui/Skeleton";

function AboutRow({ id, image, imageAlt, title, paragraph, imageFirst = false, headingLevel = "h2", loading = false }) {
  const Heading = headingLevel;

  return (
    <section id={id} className="scroll-mt-[4.75rem] px-5 py-4 sm:px-8 lg:scroll-mt-[5.5rem] lg:px-12 lg:py-5">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[1.5rem] bg-brand-primary/5 lg:grid-cols-2">
        <div
          className={`h-80 max-h-80 overflow-hidden sm:h-96 sm:max-h-96 lg:relative lg:h-auto lg:max-h-none lg:self-stretch ${
            imageFirst ? "order-1" : "order-1 lg:order-2"
          }`}
        >
          {loading ? <Skeleton className="h-full w-full rounded-none lg:absolute lg:inset-0" /> : image && <img
            src={image}
            alt={imageAlt}
            className="h-full max-h-full w-full object-cover lg:absolute lg:inset-0"
          />}
        </div>
        <div
          className={`flex flex-col justify-center px-7 py-10 sm:px-12 sm:py-14 lg:px-14 xl:px-20 ${
            imageFirst ? "order-2" : "order-2 lg:order-1"
          }`}
        >
          <span aria-hidden="true" className="mb-6 h-1 w-10 rounded-full bg-brand-secondary" />
          <Heading className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-primary sm:text-4xl">
            {loading ? <Skeleton className="h-9 w-4/5" /> : title}
          </Heading>
          <div className="mt-6 text-base leading-8 text-muted sm:text-lg">
            {loading ? <div className="space-y-3" aria-hidden="true"><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /></div> : <p className="whitespace-pre-line">{paragraph}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage({ locale }) {
  const content = aboutPageContent[locale];
  const { status, data } = useAboutContent();
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash === "#our-mission" || hash === "#our-vision") {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, key, status, locale]);
  const saved = data?.translations?.[locale];
  const row = (section) => data?.translations && !saved?.[section]
    ? { ...content[section], title: "", paragraph: "" }
    : { ...content[section], ...saved?.[section] };
  const notice = locale === "fa" ? "محتوای این زبان در دسترس نیست." : locale === "ps" ? "د دې ژبې منځپانګه نشته." : "Content is unavailable in this language.";
  const errorNotice = locale === "fa" ? "بارگذاری محتوای ذخیره‌شده ممکن نشد." : locale === "ps" ? "خوندي منځپانګه پورته نه شوه." : "Saved content could not be loaded.";

  return (
    <main className="bg-white pb-4 pt-4 lg:pb-10 lg:pt-10">
      {status === "error" && <p role="alert" className="mx-auto max-w-7xl px-5 text-sm text-muted">{errorNotice}</p>}
      {status === "ready" && !saved && <p role="status" className="mx-auto max-w-7xl px-5 text-sm text-muted">{notice}</p>}
      {status === "loading" ? <div role="status" aria-busy="true"><span className="sr-only">Loading</span><AboutRow id="our-mission" loading /><AboutRow id="our-vision" loading imageFirst /></div> : saved && <>
        <AboutRow id="our-mission" image={data?.images?.overview} {...row("overview")} />
        <AboutRow id="our-vision" image={data?.images?.approach} imageFirst {...row("approach")} />
      </>}
    </main>
  );
}
