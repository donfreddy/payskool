import { useTranslations } from "next-intl";

import { PilotRequestForm } from "./pilot-request-form";
import { frame, section } from "./styles";

export function FinalCta() {
  const t = useTranslations("finalCta");

  return (
    <section id="demande" aria-labelledby="final-title" className={section}>
      <div className={frame}>
        <div className="rounded-3xl bg-white px-6 py-14 text-center ring-1 ring-payskool-border sm:px-14 sm:py-20">
          <h2 id="final-title" className="display-heading mx-auto max-w-2xl text-4xl text-balance text-payskool-navy sm:text-5xl">
            {t("title")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-pretty text-payskool-navy/75">{t("text")}</p>
          <div className="mx-auto max-w-3xl">
            <PilotRequestForm />
          </div>
          <p className="mt-6 text-sm text-payskool-navy/65">{t("note")}</p>
        </div>
      </div>
    </section>
  );
}
