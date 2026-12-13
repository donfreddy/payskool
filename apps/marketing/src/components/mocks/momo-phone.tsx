import { Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";

import { PhoneFrame } from "./primitives";

type Payment = { date: string; method: string; amount: string };

/** One instalment paid from home in small amounts, until it is settled. */
export function MomoPhone() {
  const t = useTranslations("mocks.momo");
  const payments = t.raw("payments") as Payment[];

  return (
    <PhoneFrame label={t("label")}>
      <div className="px-4 pt-2 pb-6">
        <p className="text-center text-xs font-semibold text-payskool-muted">{t("school")}</p>

        <div className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-payskool-border">
          <p className="text-xs font-semibold text-payskool-muted">{t("instalment")}</p>
          <p className="mono-data mt-1 text-lg font-bold">
            {t("paid")} <span className="text-xs font-semibold text-payskool-muted">/ {t("total")}</span>
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-payskool-bg">
            <div className="h-full w-[37.5%] rounded-full bg-payskool-emerald-solid" />
          </div>
          <p className="mt-2 text-xs text-payskool-muted">
            {t("remainingLabel")} <span className="mono-data font-semibold text-payskool-navy">{t("remaining")}</span>
          </p>
        </div>

        <ul className="mt-4 divide-y divide-payskool-border rounded-xl bg-white px-3 ring-1 ring-payskool-border">
          {payments.map((payment) => (
            <li key={payment.date + payment.amount} className="flex items-center gap-2.5 py-2.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-payskool-emerald/10">
                <Smartphone className="size-3.5 text-payskool-emerald" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold">{payment.method}</p>
                <p className="text-xs text-payskool-muted">{payment.date}</p>
              </div>
              <p className="mono-data text-xs font-bold">+ {payment.amount}</p>
            </li>
          ))}
        </ul>

        <div className="mt-4 rounded-xl bg-payskool-emerald-solid py-2.5 text-center text-xs font-semibold text-white">
          {t("cta")}
        </div>
      </div>
    </PhoneFrame>
  );
}
