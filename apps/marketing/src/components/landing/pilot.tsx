import { Check, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";

import { whatsappUrl } from "@/lib/whatsapp";

import { Reveal } from "./reveal";
import { eyebrow, frame, lead, primaryButton, section, sectionTitle } from "./styles";

type Step = { title: string; text: string };

export function Pilot() {
  const t = useTranslations("pilot");
  const wa = useTranslations("whatsapp");
  const offer = t.raw("offer") as string[];
  const steps = t.raw("steps") as Step[];

  return (
    <section id="pilote" aria-labelledby="pilot-title" className={`${section} bg-white`}>
      <div className={`${frame} grid gap-16 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <p className={eyebrow}>{t("eyebrow")}</p>
          <h2 id="pilot-title" className={sectionTitle}>
            {t("title")}
          </h2>
          <p className={lead}>{t("intro")}</p>

          <h3 className="mt-10 text-lg font-bold text-payskool-navy">{t("offerTitle")}</h3>
          <ul className="mt-4 space-y-3">
            {offer.map((line) => (
              <li key={line} className="flex gap-3 text-base text-payskool-navy/85">
                <Check className="mt-1 size-4 shrink-0 text-payskool-emerald" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-xl text-sm text-pretty text-payskool-navy/70">{t("after")}</p>
        </div>

        <Reveal className="lg:pt-16">
          <h3 className="text-lg font-bold text-payskool-navy">{t("stepsTitle")}</h3>
          <ol className="relative mt-6 space-y-8 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-payskool-border">
            {steps.map((step, index) => (
              <li key={step.title} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
                <span
                  className="mono-data relative grid size-10 place-items-center rounded-xl bg-payskool-navy text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div className="pt-1.5">
                  <p className="text-lg font-bold text-payskool-navy">{step.title}</p>
                  <p className="mt-1 text-base text-pretty text-payskool-navy/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <a href={whatsappUrl(wa("intro"))} className={`${primaryButton} mt-10`}>
            <MessageCircle className="size-5" aria-hidden="true" />
            {t("cta")}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
