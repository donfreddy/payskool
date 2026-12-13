import { CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";

import { MomoPhone } from "@/components/mocks/momo-phone";

import { Reveal } from "./reveal";
import { eyebrow, frame, lead, section, sectionTitle } from "./styles";

type Point = { title: string; text: string };

/**
 * Parents pay from home, in small amounts: it removes the trip to the bank or the school,
 * and the need to have the whole instalment at once. Visual left (zig-zag with Overview).
 */
export function MobileMoney() {
  const t = useTranslations("momo");
  const points = t.raw("points") as Point[];
  const caption = useTranslations("mocks.momo")("caption");

  return (
    <section id="mobile-money" aria-labelledby="momo-title" className={`${section} bg-white`}>
      <div className={`${frame} grid items-center gap-14 lg:grid-cols-2 lg:gap-20`}>
        <Reveal className="order-last lg:order-first">
          <div className="grid place-items-center rounded-3xl bg-payskool-bg px-6 py-12 sm:py-14">
            <MomoPhone />
          </div>
          <p className="mt-4 text-center text-sm text-payskool-navy/65">{caption}</p>
        </Reveal>

        <div>
          <p className={eyebrow}>{t("eyebrow")}</p>
          <h2 id="momo-title" className={sectionTitle}>
            {t("title")}
          </h2>
          <p className={lead}>{t("text")}</p>

          <ul className="mt-10 space-y-6">
            {points.map((point) => (
              <li key={point.title} className="flex gap-4">
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-payskool-emerald" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold text-payskool-navy">{point.title}</h3>
                  <p className="mt-1 text-base text-pretty text-payskool-navy/75">{point.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
