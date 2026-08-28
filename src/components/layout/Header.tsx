"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { cn } from "@/lib/utils";

const navItems = [
  { key: "home", href: "/" },
  { key: "about", href: "/hakkimizda" },
  { key: "services", href: "/hizmetlerimiz" },
  { key: "projects", href: "/projeler" },
  { key: "citizenship", href: "/vatandaslik-sureci" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/iletisim" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur-sm border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/" className="flex flex-col items-start">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center border border-gold text-gold font-serif text-lg font-bold">
              PV
            </div>
            <div>
              <span className="block text-gold font-serif text-lg font-bold tracking-widest">
                PASSOVISTA
              </span>
              <span className="block text-[10px] text-white/50 tracking-wider">
                CITIZENSHIP BY INVESTMENT
              </span>
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "text-xs font-medium tracking-wider uppercase transition-colors",
                isActive(item.href)
                  ? "text-gold border-b border-gold pb-0.5"
                  : "text-white/80 hover:text-gold"
              )}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <LanguageSwitcher />
          <Link
            href="/iletisim"
            className="flex items-center gap-2 border border-gold px-4 py-2 text-xs font-semibold tracking-wider text-gold transition-colors hover:bg-gold hover:text-navy"
          >
            {t("freeConsultation")}
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <button
          className="lg:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-navy border-t border-white/10 px-4 py-4">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "text-sm font-medium tracking-wider uppercase py-2",
                  isActive(item.href) ? "text-gold" : "text-white/80"
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
            <LanguageSwitcher />
            <Link
              href="/iletisim"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold text-gold"
            >
              {t("freeConsultation")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
