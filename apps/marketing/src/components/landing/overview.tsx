import { useTranslations } from "next-intl";

import { DashboardPhone } from "@/components/mocks/dashboard-phone";

import { Reveal } from "./reveal";
import { eyebrow, frame, lead, section, sectionTitle } from "./styles";

type Item = { title: string; text: string };

/** The owner's view: where the money stands, from a phone. */
export function Overview() {
  const t = useTranslations("overview");
  const items = t.raw("items") as Item[];
  const caption = useTranslations("mocks.dashboard")("caption");

  return (
    <section id="tableau" aria-labelledby="overview-title" className={section}>
      <div className={`${frame} grid items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20`}>
        <div>
          <p className={eyebrow}>{t("eyebrow")}</p>
          <h2 id="overview-title" className={sectionTitle}>
            {t("title")}
          </h2>
          <p className={lead}>{t("text")}</p>

          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {items.map((item, index) => (
              <div key={item.title} className={index === 0 ? "sm:col-span-2" : undefined}>
                <dt className="text-lg font-bold text-payskool-navy">{item.title}</dt>
                <dd className="mt-1 text-base text-pretty text-payskool-navy/75">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Reveal>
          <DashboardPhone />
          <p className="mt-5 text-center text-sm text-payskool-navy/65">{caption}</p>
        </Reveal>
      </div>
    </section>
  );
}
