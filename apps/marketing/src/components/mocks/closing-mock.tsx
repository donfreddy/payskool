import { CircleCheck, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";

type Row = { name: string; count: string; amount: string; status: string; ok: boolean };

/** Daily close: what each cashier collected, with any gap flagged by name. */
export function ClosingMock() {
  const t = useTranslations("mocks.closing");
  const rows = t.raw("rows") as Row[];

  return (
    <div className="flex flex-col gap-3 text-payskool-navy">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-bold">{t("title")}</p>
        <span className="mono-data text-xs text-payskool-muted">{t("date")}</span>
      </div>

      <ul className="divide-y divide-payskool-border rounded-xl border border-payskool-border">
        {rows.map((row) => (
          <li key={row.name} className="flex items-center gap-3 px-3 py-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-payskool-navy text-xs font-bold text-white">
              {row.name.slice(0, 1)}
              {row.name.split(" ").at(-1)?.slice(0, 1)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{row.name}</p>
              <p className="text-xs text-payskool-muted">{row.count}</p>
            </div>
            <p className="mono-data text-sm font-bold">{row.amount}</p>
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold ${
                row.ok ? "bg-payskool-emerald/10 text-payskool-emerald" : "bg-payskool-brick/10 text-payskool-brick"
              }`}
            >
              {row.ok ? <CircleCheck className="size-3.5" /> : <TriangleAlert className="size-3.5" />}
              {row.status}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex items-baseline justify-between rounded-xl bg-payskool-bg px-3 py-3">
        <span className="text-xs font-semibold text-payskool-muted">{t("totalLabel")}</span>
        <span className="mono-data text-base font-bold">
          {t("total")} <span className="text-xs text-payskool-muted">{t("currency")}</span>
        </span>
      </div>
    </div>
  );
}
