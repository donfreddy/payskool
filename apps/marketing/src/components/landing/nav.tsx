"use client";

import { Menu, MessageCircle, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Link } from "@/i18n/navigation";
import { whatsappUrl } from "@/lib/whatsapp";

import { Logo } from "./logo";

/** Anchors point at the home page, so they also work from /about or /careers. */
const links = [
  { href: "/#controle", key: "control" },
  { href: "/#recu", key: "proof" },
  { href: "/#relances", key: "reminders" },
  { href: "/#pilote", key: "pilot" },
  { href: "/#faq", key: "faq" },
] as const;

const cta =
  "items-center justify-center gap-2 bg-payskool-emerald-solid font-semibold text-white transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-emerald-800 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-payskool-emerald focus-visible:ring-offset-2 focus-visible:outline-none";

export function Nav() {
  const t = useTranslations("nav");
  const wa = useTranslations("whatsapp");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", close);
    // The panel only exists below lg: widening the window (a tablet rotating) closes it,
    // otherwise the scroll lock would stay on with nothing visible to undo it.
    const wide = window.matchMedia("(min-width: 64rem)");
    const closeOnWide = () => wide.matches && setOpen(false);
    wide.addEventListener("change", closeOnWide);

    // The menu covers the page: keep the page behind it from scrolling or taking focus.
    const behind = [document.getElementById("main"), document.querySelector("body > footer, footer")];
    document.body.style.overflow = "hidden";
    behind.forEach((element) => element?.setAttribute("inert", ""));
    return () => {
      window.removeEventListener("keydown", close);
      wide.removeEventListener("change", closeOnWide);
      document.body.style.overflow = "";
      behind.forEach((element) => element?.removeAttribute("inert"));
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      {/* Floating bar, off the edge and sized to its content, on a translucent blurred surface. */}
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 rounded-2xl border border-payskool-border/80 bg-white/80 py-2 pr-2 pl-4 shadow-sm shadow-payskool-navy/[0.04] backdrop-blur-md">
        <Link
          href="/"
          aria-label={t("home")}
          className="rounded-md focus-visible:ring-2 focus-visible:ring-payskool-emerald focus-visible:outline-none"
        >
          <Logo />
        </Link>

        <nav aria-label={t("label")} className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-payskool-navy/75 transition-colors duration-300 hover:bg-payskool-bg hover:text-payskool-navy"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <a href={whatsappUrl(wa("intro"))} className={`${cta} hidden min-h-10 rounded-xl px-4 text-sm lg:inline-flex`}>
          <MessageCircle className="size-4" aria-hidden="true" />
          {t("cta")}
        </a>

        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={open ? "mobile-menu" : undefined}
          aria-label={open ? t("closeMenu") : t("openMenu")}
          className="relative grid size-11 place-items-center rounded-xl text-payskool-navy transition-colors duration-300 hover:bg-payskool-bg lg:hidden"
        >
          <Menu
            className={`absolute size-5 transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "rotate-90 opacity-0" : "opacity-100"}`}
            aria-hidden="true"
          />
          <X
            className={`absolute size-5 transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "opacity-100" : "-rotate-90 opacity-0"}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="animate-fade-in fixed inset-x-4 top-24 bottom-4 overflow-y-auto rounded-2xl border border-payskool-border bg-white p-4 shadow-xl lg:hidden"
        >
          <nav aria-label={t("mobileLabel")} className="flex flex-col">
            {links.map((link, index) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${index * 60}ms` }}
                className="animate-menu-in border-b border-payskool-border py-4 text-xl font-semibold text-payskool-navy"
              >
                {t(link.key)}
              </Link>
            ))}
            <a
              href={whatsappUrl(wa("intro"))}
              style={{ animationDelay: `${links.length * 60}ms` }}
              className={`${cta} animate-menu-in mt-6 inline-flex min-h-12 rounded-xl text-base`}
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              {t("cta")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
