import { useTranslations } from "next-intl";

import { ClosingMock } from "@/components/mocks/closing-mock";
import { AppFrame } from "@/components/mocks/primitives";

import { Reveal } from "./reveal";
import { eyebrow, frame, lead, section, sectionTitle } from "./styles";

type Point = { title: string; text: string };

/** Cash desk control: the core promise. Text left, the daily close right. */
export function Desk() {
  const t = useTranslations("desk");
  const mock = useTranslations("mocks.closing");
  const points = t.raw("points") as Point[];

  return (
    <section id="controle" aria-labelledby="desk-title" className={section}>
      <div className={`${frame} grid items-center gap-14 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <p className={eyebrow}>{t("eyebrow")}</p>
          <h2 id="desk-title" className={sectionTitle}>
            {t("title")}
          </h2>
          <p className={lead}>{t("text")}</p>

          <ol className="mt-10 space-y-8">
            {points.map((point, index) => (
              <li key={point.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
                <span
                  className="mono-data grid size-10 place-items-center rounded-xl bg-payskool-navy text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-payskool-navy">{point.title}</h3>
                  <p className="mt-1 text-base text-pretty text-payskool-navy/75">{point.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <Reveal>
          <AppFrame path="/caisse/cloture" label={mock("label")}>
            <ClosingMock />
          </AppFrame>
          <p className="mt-4 text-center text-sm text-payskool-navy/65">{mock("caption")}</p>
        </Reveal>
      </div>
    </section>
  );
}
