"use client";

import { Globe } from "lucide-react";

import { Link, usePathname } from "@/i18n/navigation";

/** The same page in the other language: a plain link, so crawlers follow it too. */
export function LanguageSwitch({ locale, label }: { locale: string; label: string }) {
  const pathname = usePathname();

  return (
    <Link
      href={pathname}
      locale={locale}
      lang={locale}
      hrefLang={locale}
      className="inline-flex items-center gap-1.5 text-sm text-payskool-navy/70 transition-colors duration-300 hover:text-payskool-navy"
    >
      <Globe className="size-4" aria-hidden="true" />
      {label}
    </Link>
  );
}
