import { Quote } from "lucide-react";
import Skeleton from "../ui/Skeleton";
import useSectionSettings from "../../content/useSectionSettings";
import { testimonialContent } from "../../content/testimonialContent";

export default function Testimonial({ locale }) {
  const { status, data } = useSectionSettings("testimonial");
  const content = { ...(testimonialContent[locale] ?? testimonialContent.en), ...(data?.translations?.[locale] ?? {}) };
  if (status === "loading") return <section aria-busy="true" aria-label={{ en: "Loading", fa: "در حال بارگذاری", ps: "پورته کېږي" }[locale] ?? "Loading"} className="bg-brand-primary/5 px-5 py-16 sm:px-8 sm:py-24 lg:px-12"><div className="mx-auto grid max-w-7xl gap-8 rounded-[1.5rem] bg-white p-7 sm:p-12 lg:grid-cols-[0.8fr_1.2fr]"><div className="space-y-5"><Skeleton className="h-4 w-28" /><Skeleton className="h-12 w-4/5" /><Skeleton className="h-12 w-3/5" /></div><Skeleton className="h-64 w-full rounded-2xl" /></div></section>;
  if (!content.quote || !content.name || !content.role) return null;

  return (
    <section aria-labelledby="testimonial-title" className="bg-brand-primary/5 px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[1.5rem] bg-white p-7 sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:p-16">
        <div className="flex flex-col items-start">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-primary"><span aria-hidden="true" className="size-2 rounded-full bg-brand-secondary" />{content.eyebrow}</p>
          <h2 id="testimonial-title" className="mt-5 max-w-md font-heading text-3xl font-bold leading-[1.15] tracking-tight text-[#15251b] sm:text-4xl xl:text-5xl">{content.titleStart} <span className="text-brand-primary">{content.titleAccent}</span></h2>
          <div aria-hidden="true" className="mt-8 h-px w-16 bg-brand-secondary lg:mt-auto" />
        </div>

        <figure className="rounded-2xl bg-brand-primary/5 p-7 sm:p-10 lg:p-12">
          <Quote aria-hidden="true" className="size-9 fill-brand-primary/10 text-brand-primary" strokeWidth={1.5} />
          <blockquote className="mt-6 text-start font-heading text-lg font-semibold leading-relaxed text-ink sm:text-xl sm:leading-relaxed">“{content.quote}”</blockquote>
          <figcaption className="mt-8 flex items-center gap-4 border-t border-brand-primary/10 pt-6">
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-primary/10 font-heading text-lg font-bold text-brand-primary">{content.name?.trim().charAt(0)}</span>
            <div><cite className="block text-base font-bold not-italic text-ink">{content.name}</cite><p className="mt-1 text-sm text-muted">{content.role}</p></div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
