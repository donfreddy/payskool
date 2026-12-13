import { Check } from "lucide-react";
import { useTranslations } from "next-intl";

import { ReminderStudio } from "./reminder-studio";
import { Reveal } from "./reveal";
import { eyebrow, frame, section, sectionTitle } from "./styles";

/** Collection follows from the register: reminders stop because the desk knows who paid. */
export function Reminders() {
  const t = useTranslations("reminders");
  const rules = t.raw("rules") as string[];

  return (
    <section id="relances" aria-labelledby="reminders-title" className={`${section} bg-white`}>
      <div className={frame}>
        <div className="max-w-3xl">
          <p className={eyebrow}>{t("eyebrow")}</p>
          <h2 id="reminders-title" className={sectionTitle}>
            {t("title")}
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-pretty text-payskool-navy/75">{t("intro")}</p>
        </div>

        <Reveal className="mt-12">
          <ReminderStudio />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-12">
          <h3 className="text-lg font-bold text-payskool-navy">{t("rulesTitle")}</h3>
          <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {rules.map((rule) => (
              <li key={rule} className="flex gap-3 text-base text-pretty text-payskool-navy/80">
                <Check className="mt-1 size-4 shrink-0 text-payskool-emerald" aria-hidden="true" />
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
