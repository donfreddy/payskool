import { CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";

import { VerifyPhone } from "@/components/mocks/verify-phone";

import { Reveal } from "./reveal";
import { eyebrow, frame, lead, section, sectionTitle } from "./styles";

type Point = { title: string; text: string };

/** The receipt as proof: visual left, text right (zig-zag with the cash desk section). */
export function Proof() {
  const t = useTranslations("proof");
  const points = t.raw("points") as Point[];
  const caption = useTranslations("mocks.verify")("caption");

  return (
    <section id="recu" aria-labelledby="proof-title" className={`${section} bg-white`}>
      <div className={`${frame} grid items-center gap-14 lg:grid-cols-2 lg:gap-20`}>
        <Reveal className="order-last lg:order-first">
          <div className="grid place-items-center rounded-3xl bg-payskool-bg px-6 py-12 sm:py-14">
            <VerifyPhone />
          </div>
          <p className="mt-4 text-center text-sm text-payskool-navy/65">{caption}</p>
        </Reveal>

        <div>
          <p className={eyebrow}>{t("eyebrow")}</p>
          <h2 id="proof-title" className={sectionTitle}>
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
