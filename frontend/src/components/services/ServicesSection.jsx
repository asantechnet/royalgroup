import { CircleHelp } from "lucide-react";
import { useState } from "react";
import Button from "../ui/Button";
import { serviceIcons } from "./serviceIcons";
import { servicesContent } from "../../content/servicesContent";
import useServices from "../../content/useServices";
import { ServiceSkeletons, ServiceState } from "./ServiceStates";
import { serviceStateMessages } from "./serviceStateMessages";
import { displayedServices, serviceNumber } from "./serviceDisplay";

export default function ServicesSection({ locale }) {
  const content = servicesContent[locale] ?? servicesContent.en;
  const { data, loading, error, retry } = useServices(locale);
  const messages = serviceStateMessages[locale] ?? serviceStateMessages.en;
  const [expanded, setExpanded] = useState(false);
  const toggleLabels = { en: ["See more", "See less"], fa: ["مشاهده بیشتر", "مشاهده کمتر"], ps: ["نور وګورئ", "لږ وګورئ"] };

  return (
    <section aria-labelledby="services-overview-title" className="overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-[1440px] rounded-[1.5rem] bg-brand-primary/5 px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-brand-primary/15 pb-8">
          <div><p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-primary"><span className="size-2 rounded-full bg-brand-secondary" />{content.homeEyebrow}</p>
          <h2 id="services-overview-title" className="mt-4 font-heading text-3xl font-bold leading-[1.15] tracking-tight text-[#15251b] sm:text-4xl">
            {content.homeTitle}
          </h2></div>
        </div>

        <div id="home-services-list" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {loading ? <ServiceSkeletons label={messages.loading} /> : error || !data.length ? <ServiceState error={error} retry={retry} messages={messages} /> : displayedServices(data, !expanded).map((service, index) => {
            const Icon = serviceIcons[service.icon] || CircleHelp;

            return (
              <article
                className="group flex min-h-60 flex-col rounded-2xl bg-white p-7 transition-colors duration-300 hover:bg-white/80 sm:p-8"
                key={service.id}
              >
                <div className="flex items-start justify-between"><div className="grid size-12 place-items-center rounded-xl bg-brand-primary/5 text-brand-primary">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
                </div><span className="text-sm font-semibold text-brand-primary/45">{serviceNumber(index)}</span></div>
                {service.translation ? <><h3 className="mt-8 font-heading text-xl font-bold text-ink">{service.translation.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{service.translation.description}</p></> : <p className="mt-8 text-base leading-7 text-muted">{messages.missing}</p>}
              </article>
            );
          })}
        </div>
        {!loading && !error && data.length > 6 && <div className="mt-8 flex justify-center"><Button variant="outline" size="lg" aria-expanded={expanded} aria-controls="home-services-list" onClick={() => setExpanded((value) => !value)}>{(toggleLabels[locale] ?? toggleLabels.en)[expanded ? 1 : 0]}</Button></div>}
      </div>
    </section>
  );
}
