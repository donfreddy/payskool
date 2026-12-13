import { MessageCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

const fields = [
  { name: "school", autoComplete: "organization", inputMode: "text", required: true },
  { name: "city", autoComplete: "address-level2", inputMode: "text", required: false },
  { name: "students", autoComplete: "off", inputMode: "numeric", required: false },
] as const;

/**
 * Posts to /api/pilot, which answers with a redirect to WhatsApp carrying the
 * pre-filled request. Nothing is stored; the promoter reviews and sends the
 * message. Works without JavaScript.
 */
export function PilotRequestForm() {
  const t = useTranslations("finalCta");
  const locale = useLocale();

  return (
    <form method="post" action="/api/pilot" className="mt-10 grid gap-3 text-left sm:grid-cols-3">
      <input type="hidden" name="locale" value={locale} />
      {fields.map((field) => (
        <label key={field.name} className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-payskool-navy/80">{t(field.name)}</span>
          <input
            name={field.name}
            placeholder={t(`${field.name}Placeholder`)}
            autoComplete={field.autoComplete}
            inputMode={field.inputMode}
            required={field.required}
            maxLength={120}
            className="h-12 rounded-xl border border-payskool-border bg-payskool-bg px-4 text-base text-payskool-navy placeholder:text-payskool-muted transition-colors duration-300 focus-visible:border-payskool-emerald focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-payskool-emerald/30 focus-visible:outline-none"
          />
        </label>
      ))}
      <button
        type="submit"
        className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-payskool-emerald-solid px-5 text-base font-semibold text-white transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-emerald-800 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-payskool-emerald focus-visible:ring-offset-2 focus-visible:outline-none sm:col-span-3 sm:justify-self-center"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        {t("submit")}
      </button>
    </form>
  );
}
