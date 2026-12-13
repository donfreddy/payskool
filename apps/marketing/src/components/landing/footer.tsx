import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { whatsappUrl } from "@/lib/whatsapp";

import { Logo } from "./logo";
import { frame, textLink } from "./styles";

const languageKeys = { fr: "languageFr", en: "languageEn" } as const;

/** Main contact, legal links and language: no link farm. */
export function Footer() {
  const t = useTranslations("footer");
  const wa = useTranslations("whatsapp");
  const current = useLocale();

  const legal = [
    { href: "/legal/mentions", label: t("mentions") },
    { href: "/legal/privacy", label: t("privacy") },
    { href: "/legal/terms", label: t("terms") },
    { href: "/legal/cookies", label: t("cookies") },
  ];

  return (
    <footer className="border-t border-payskool-border bg-white">
      <div className={`${frame} flex flex-col gap-10 py-14 lg:flex-row lg:items-start lg:justify-between`}>
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-base text-pretty text-payskool-navy/70">{t("tagline")}</p>
          <a href={whatsappUrl(wa("question"))} className={`${textLink} mt-4 text-payskool-emerald`}>
            {t("contact")}
          </a>
        </div>

        <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
          <nav aria-label={t("columnLegal")}>
            <p className="text-sm font-semibold text-payskool-navy/65">{t("columnLegal")}</p>
            <ul className="mt-3 space-y-2">
              {legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-base text-payskool-navy/80 transition-colors duration-300 hover:text-payskool-navy">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Language detection can send a French speaker with an English phone to /en:
              this is the way back. */}
          <nav aria-label={t("columnLanguage")}>
            <p className="text-sm font-semibold text-payskool-navy/65">{t("columnLanguage")}</p>
            <ul className="mt-3 space-y-2">
              {routing.locales.map((locale) => (
                <li key={locale}>
                  <Link
                    href="/"
                    locale={locale}
                    lang={locale}
                    aria-current={locale === current ? "page" : undefined}
                    className="text-base text-payskool-navy/80 transition-colors duration-300 hover:text-payskool-navy aria-[current=page]:font-semibold aria-[current=page]:text-payskool-navy"
                  >
                    {t(languageKeys[locale])}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="border-t border-payskool-border">
        <p className={`${frame} py-6 text-sm text-payskool-navy/65`}>
          © {new Date().getFullYear()} Payskool. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
