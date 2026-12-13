import { CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";

import { PhoneFrame } from "./primitives";

type Row = { label: string; value: string };

/** What anyone sees after scanning a receipt's QR code: the payment as recorded. */
export function VerifyPhone() {
  const t = useTranslations("mocks.verify");
  const rows = t.raw("rows") as Row[];

  return (
    <PhoneFrame label={t("label")}>
      <div className="px-4 pt-2 pb-6">
        <p className="text-center text-xs font-semibold text-payskool-muted">{t("header")}</p>

        <div className="mt-5 flex flex-col items-center text-center">
          <span className="grid size-14 place-items-center rounded-full bg-payskool-emerald/10">
            <CircleCheck className="size-8 text-payskool-emerald" />
          </span>
          <p className="mt-3 text-lg font-bold">{t("status")}</p>
          <p className="mono-data mt-1 text-sm font-semibold text-payskool-muted">{t("number")}</p>
        </div>

        <dl className="mt-5 divide-y divide-payskool-border rounded-xl bg-white px-3 ring-1 ring-payskool-border">
          {rows.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-3 py-2.5">
              <dt className="text-xs text-payskool-muted">{row.label}</dt>
              <dd className="mono-data text-right text-xs font-semibold">{row.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-center text-xs text-payskool-muted">{t("note")}</p>
      </div>
    </PhoneFrame>
  );
}
