import { localeMetadata } from "../../config/site";
import Skeleton from "../ui/Skeleton";
import useSectionSettings from "../../content/useSectionSettings";
import { homeBannerContent } from "../../content/homeBannerContent";

export default function CommunityBanner({ locale, banner = homeBannerContent }) {
  const { status, data } = useSectionSettings("banner");
  const content = { ...(banner.content[locale] ?? banner.content.en), ...(data?.translations?.[locale] ?? {}) };
  const direction = localeMetadata[locale]?.direction ?? "ltr";

  if (status === "loading") return <section aria-busy="true" aria-label={{ en: "Loading", fa: "در حال بارگذاری", ps: "پورته کېږي" }[locale] ?? "Loading"} className="bg-brand-primary/5 px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12"><Skeleton className="mx-auto h-56 w-full max-w-7xl rounded-3xl" /></section>;
  if (!content.title || !content.description) return null;

  return (
    <section aria-labelledby={`banner-${banner.id}-title`} className="bg-brand-primary/5 px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12" dir={direction}>
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="flex items-center px-3 py-3 sm:px-6 sm:py-5 lg:px-10">
          <div className="max-w-xl">
            <h2 id={`banner-${banner.id}-title`} className="font-heading text-2xl font-extrabold leading-[1.25] tracking-tight text-brand-primary sm:text-[1.75rem] lg:text-[2.125rem] xl:text-4xl">
              {content.title}
            </h2>
            <p className="mt-4 text-base leading-8 text-muted sm:text-lg">
              {content.description}
            </p>
          </div>
        </div>

        <div className="h-44 overflow-hidden rounded-2xl sm:h-52 lg:h-56">
          {data?.image && <img
            src={data.image}
            alt={content.title}
            className="h-full w-full object-contain"
            loading="lazy"
          />}
        </div>
      </div>
    </section>
  );
}
