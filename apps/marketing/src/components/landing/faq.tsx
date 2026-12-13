import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

import { whatsappUrl } from "@/lib/whatsapp";

import { frame, sectionTitle } from "./styles";

type Item = { q: string; a: string };

export function Faq() {
  const t = useTranslations("faq");
  const wa = useTranslations("whatsapp");
  const items = t.raw("items") as Item[];

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 bg-white py-20 sm:py-28">
      <div
        className={`${frame} grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16`}
      >
        <div>
          <h2 id="faq-title" className={sectionTitle}>
            {t("title")}
          </h2>
          <p className="mt-5 text-payskool-navy/75">
            {t("more")}{" "}
            <a
              href={whatsappUrl(wa("question"))}
              className="font-semibold text-payskool-emerald underline decoration-payskool-emerald/40 underline-offset-4 hover:decoration-payskool-emerald"
            >
              {t("contact")}
            </a>
          </p>
        </div>

        <div className="divide-y divide-payskool-border border-y border-payskool-border">
          {items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer items-start justify-between gap-4 py-5 text-[17px] font-semibold text-payskool-navy focus-visible:ring-2 focus-visible:ring-payskool-emerald focus-visible:outline-none">
                {item.q}
                <ChevronDown
                  className="mt-1 h-5 w-5 shrink-0 text-payskool-navy/50 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="-mt-1 pb-5 leading-relaxed text-payskool-navy/75">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
