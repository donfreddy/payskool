import { Banknote, CircleCheck, Clock, ScanLine } from "lucide-react";
import { useTranslations } from "next-intl";

/** Cash desk: find the student, see the instalments, take the payment. */
export function CashierMock() {
  const t = useTranslations("mocks.cashier");

  return (
    <div className="flex flex-col gap-2.5 text-payskool-navy">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-bold">{t("find")}</p>
        <span className="text-[11px] font-semibold text-payskool-muted">{t("scheduleTitle")}</span>
      </div>

      <div className="flex items-center gap-2 rounded-lg bg-payskool-bg px-3 py-2 ring-1 ring-payskool-border ring-inset">
        <ScanLine className="h-3.5 w-3.5 text-payskool-emerald" />
        <span className="text-[12px] text-payskool-muted">{t("search")}</span>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-payskool-border p-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-payskool-emerald/10 text-[12px] font-bold text-payskool-emerald">
          {t("initials")}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold">{t("studentName")}</p>
          <p className="mono-data text-[11px] text-payskool-muted">{t("studentMeta")}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-semibold text-payskool-muted">{t("balanceLabel")}</p>
          <p className="mono-data text-[14px] font-bold">{t("balanceValue")}</p>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_7.5rem] gap-2.5">
        <div className="rounded-xl border border-payskool-border p-3">
          <p className="mb-2 flex justify-between gap-2 text-[10px] font-semibold text-payskool-muted">
            <span>{t("coverage")}</span>
            <span className="mono-data text-payskool-navy">{t("coverageValue")}</span>
          </p>
          <ul className="flex flex-col gap-2">
            <li className="flex items-center gap-2">
              <CircleCheck className="h-3.5 w-3.5 text-payskool-emerald" />
              <span className="flex-1 text-[12px] font-semibold">{t("t1Label")}</span>
              <span className="rounded bg-payskool-emerald/10 px-1.5 py-0.5 text-[10px] font-bold text-payskool-emerald">
                {t("t1Status")}
              </span>
            </li>
            <li className="rounded-lg border border-payskool-amber/40 bg-payskool-amber/5 px-2 py-1.5">
              <div className="flex items-center gap-2">
                <span className="ml-1 h-1.5 w-1.5 shrink-0 rounded-full bg-payskool-amber-solid" />
                <span className="flex-1 text-[12px] font-bold">{t("t2Label")}</span>
                <span className="rounded bg-payskool-amber/10 px-1.5 py-0.5 text-[10px] font-bold text-payskool-amber">
                  {t("t2Status")}
                </span>
              </div>
              <p className="mt-0.5 ml-4 text-[10px] font-semibold text-payskool-amber">{t("nextDue")}</p>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-payskool-muted/60" />
              <span className="flex-1 text-[12px] font-semibold">{t("t3Label")}</span>
              <span className="rounded bg-payskool-bg px-1.5 py-0.5 text-[10px] font-bold text-payskool-muted">
                {t("t3Status")}
              </span>
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-center rounded-xl border border-payskool-border p-3 text-center">
          <p className="text-[10px] font-semibold text-payskool-muted">{t("amountLabel")}</p>
          <p className="mono-data mt-1 text-[14px] font-bold">{t("amountValue")}</p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 rounded-lg bg-payskool-emerald-solid py-2.5 text-[13px] font-bold text-white">
        <Banknote className="h-4 w-4" />
        {t("collectCta")}
      </div>
    </div>
  );
}
