import { useTranslations } from "next-intl";

import { Reveal } from "./reveal";
import { eyebrow, frame, lead, section, sectionTitle } from "./styles";

type Item = { title: string; text: string };

export function Problem() {
  const t = useTranslations("problem");
  const items = t.raw("items") as Item[];

  return (
    <section aria-labelledby="problem-title" className={`${section} bg-white`}>
      <div className={`${frame} grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20`}>
        <div>
          <p className={eyebrow}>{t("eyebrow")}</p>
          <h2 id="problem-title" className={sectionTitle}>
            {t("title")}
          </h2>
          <p className={lead}>{t("intro")}</p>
        </div>

        <div>
          <ol className="divide-y divide-payskool-border border-y border-payskool-border">
            {items.map((item, index) => (
              <li key={item.title}>
                <Reveal delay={index * 60} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-8">
                  <span className="mono-data text-sm font-semibold text-payskool-muted" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-payskool-navy">{item.title}</h3>
                    <p className="mt-2 max-w-prose text-base text-pretty text-payskool-navy/75">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal>
            <p className="mt-10 text-2xl font-semibold text-balance text-payskool-navy">{t("turn")}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
