import { ArrowDown, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";

import { AppFrame } from "@/components/mocks/primitives";
import { CashierMock } from "@/components/mocks/school-mocks";
import { whatsappUrl } from "@/lib/whatsapp";

import { Receipt } from "./receipt";
import { frame, primaryButton, textLink } from "./styles";

export function Hero() {
  const t = useTranslations("hero");
  const wa = useTranslations("whatsapp");
  const frameLabel = useTranslations("mocks")("frameLabel");

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Faint ruled lines: the page of a register, fading out to the right. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[repeating-linear-gradient(to_bottom,transparent_0_2.5rem,rgb(15_23_42/0.05)_2.5rem_calc(2.5rem+1px))] [mask-image:linear-gradient(to_right,#000_10%,transparent_70%)]"
      />

      <div
        className={`${frame} grid items-center gap-16 pt-14 pb-24 sm:pt-20 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-8 lg:pb-32`}
      >
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-lg bg-payskool-emerald/10 px-3 py-1 text-sm font-medium text-payskool-emerald">
            <span className="size-1.5 rounded-full bg-payskool-emerald-solid" aria-hidden="true" />
            {t("status")}
          </p>

          <h1
            id="hero-title"
            className="display-heading heading-gradient mt-6 text-3xl text-balance sm:text-5xl md:text-6xl"
          >
            {t("title")}
          </h1>

          <p className="mt-6 max-w-xl text-lg text-pretty text-payskool-navy/75">{t("lead")}</p>

          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
            <a href={whatsappUrl(wa("intro"))} className={primaryButton}>
              <MessageCircle className="size-5" aria-hidden="true" />
              {t("primaryCta")}
            </a>
            <a href="#recu" className={textLink}>
              {t("secondaryCta")}
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-6 text-sm text-payskool-navy/65">{t("note")}</p>
        </div>

        {/* The payment taken at the desk, bleeding off the right edge on large screens so the
            heading keeps room. The receipt it produced is tucked behind it: only its total and
            QR code show below, so it hides nothing of the desk. */}
        <div className="relative mx-auto w-full max-w-xl sm:pr-16 sm:pb-44 lg:mx-0 lg:w-xl lg:max-w-none lg:translate-x-12 lg:pr-0">
          <div className="relative z-10">
            <AppFrame path="/caisse" label={frameLabel}>
              <CashierMock />
            </AppFrame>
          </div>
          {/* Hidden on phones: the receipt has its own section further down. */}
          <div className="absolute top-16 right-0 z-0 hidden w-56 rotate-3 sm:block lg:right-auto lg:-left-12 lg:-rotate-3">
            <Receipt />
          </div>
        </div>
      </div>
    </section>
  );
}
