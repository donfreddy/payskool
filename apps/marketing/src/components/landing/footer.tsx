import { LockKeyhole } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { whatsappUrl } from "@/lib/whatsapp";

import { LanguageSwitch } from "./language-switch";
import { Logo } from "./logo";
import { frame } from "./styles";

const languageKeys = { fr: "languageFr", en: "languageEn" } as const;

// Payskool is published by Lehmora Labs, like Famsub and Tallyno (see the legal notice).
const STUDIO = { name: "Lehmora Labs", url: "https://lehmora.com" };

const link = "text-sm text-payskool-navy/70 transition-colors duration-300 hover:text-payskool-navy";
const inlineLink =
  "font-medium text-payskool-navy underline-offset-4 transition-colors duration-300 hover:underline";

export function Footer() {
  const t = useTranslations("footer");
  const wa = useTranslations("whatsapp");
  const current = useLocale();
  const other = routing.locales.find((locale) => locale !== current) ?? routing.defaultLocale;

  const columns = [
    {
      title: t("columnProduct"),
      links: [
        { href: "/#controle", label: t("control") },
        { href: "/#recu", label: t("proof") },
        { href: "/#relances", label: t("reminders") },
        { href: "/#pilote", label: t("pilot") },
        { href: "/#faq", label: t("faq") },
      ],
    },
    {
      title: t("columnLegal"),
      links: [
        { href: "/legal/mentions", label: t("mentions") },
        { href: "/legal/privacy", label: t("privacy") },
        { href: "/legal/terms", label: t("terms") },
        { href: "/legal/cookies", label: t("cookies") },
      ],
    },
  ];

  return (
    <footer className="border-t border-payskool-border bg-white">
      <div className={`${frame} grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:py-16`}>
        <div className="flex max-w-xs flex-col items-start gap-4">
          <Link
            href="/"
            className="rounded-md focus-visible:ring-2 focus-visible:ring-payskool-emerald focus-visible:outline-none"
          >
            <Logo />
          </Link>
          <p className="text-sm text-pretty text-payskool-navy/70">{t("tagline")}</p>

          {/* The two ways to reach the team: a money product shows how to reach it. */}
          <p className="text-sm text-payskool-navy/70">
            {t("contactLabel")}{" "}
            <a href={whatsappUrl(wa("question"))} className={inlineLink}>
              {t("contact")}
            </a>{" "}
            {t("contactOr")}{" "}
            <a href={`mailto:${t("email")}`} className={inlineLink}>
              {t("email")}
            </a>
          </p>

          <p className="text-sm text-payskool-navy/70">
            {t.rich("studio", {
              studio: (chunks) => (
                <a href={STUDIO.url} target="_blank" rel="noopener" className={inlineLink}>
                  {chunks}
                </a>
              ),
            })}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:gap-20">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-sm font-semibold text-payskool-navy">{column.title}</p>
              <ul className="mt-4 space-y-3">
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-payskool-border">
        <div className={`${frame} flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between`}>
          <p className="text-sm text-payskool-navy/70">{t("copyright", { year: new Date().getFullYear() })}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="inline-flex items-center gap-2 text-sm text-payskool-navy/70">
              <LockKeyhole className="size-4" aria-hidden="true" />
              {t("payment")}
            </p>
            <LanguageSwitch locale={other} label={t(languageKeys[other])} />
          </div>
        </div>
      </div>
    </footer>
  );
}
