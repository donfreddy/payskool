import { useTranslations } from "next-intl";

import { whatsappUrl } from "@/lib/whatsapp";

import { frame, section, sectionTitle, textLink } from "./styles";

type Item = { q: string; a: string };

/** Every answer stays visible: a side by side list reads faster than a stack of chevrons. */
export function Faq() {
  const t = useTranslations("faq");
  const wa = useTranslations("whatsapp");
  const items = t.raw("items") as Item[];

  return (
    <section id="faq" aria-labelledby="faq-title" className={`${section} bg-white`}>
      <div className={frame}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="faq-title" className={sectionTitle}>
            {t("title")}
          </h2>
          <p className="text-base text-payskool-navy/75">
            {t("more")}{" "}
            <a href={whatsappUrl(wa("question"))} className={textLink}>
              {t("contact")}
            </a>
          </p>
        </div>

        <dl className="mt-14 grid gap-x-16 gap-y-10 border-t border-payskool-border pt-10 md:grid-cols-2">
          {items.map((item) => (
            <div key={item.q}>
              <dt className="text-lg font-bold text-balance text-payskool-navy">{item.q}</dt>
              <dd className="mt-2 text-base text-pretty text-payskool-navy/75">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
