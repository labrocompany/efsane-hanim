"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const common = useTranslations("common");

  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center border border-gold text-gold font-serif text-lg font-bold">
                PV
              </div>
              <span className="text-gold font-serif text-lg font-bold tracking-widest">
                PASSOVISTA
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              {t("description")}
            </p>
            <div className="flex gap-3">
              {["IG", "IN", "YT", "FB"].map((label) => (
                <a
                  key={label}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/60 hover:border-gold hover:text-gold transition-colors text-xs font-semibold"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-gold text-sm font-semibold tracking-wider mb-4">
              {t("quickLinks")}
            </h3>
            <ul className="space-y-2">
              {[
                { label: nav("home"), href: "/" },
                { label: nav("about"), href: "/hakkimizda" },
                { label: nav("services"), href: "/hizmetlerimiz" },
                { label: nav("projects"), href: "/projeler" },
                { label: nav("citizenship"), href: "/vatandaslik-sureci" },
                { label: nav("blog"), href: "/blog" },
                { label: nav("contact"), href: "/iletisim" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-gold text-sm font-semibold tracking-wider mb-4">
              {t("services")}
            </h3>
            <ul className="space-y-2">
              {[
                t("serviceItems.realEstate"),
                t("serviceItems.investment"),
                t("serviceItems.citizenship"),
                t("serviceItems.propertySelection"),
                t("serviceItems.afterSales"),
              ].map((item) => (
                <li key={item}>
                  <span className="text-sm text-white/60">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-gold text-sm font-semibold tracking-wider mb-4">
              {t("contactInfo")}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                <span className="text-sm text-white/60">{t("address")}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <span className="text-sm text-white/60">{common("phoneNumber")}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <span className="text-sm text-white/60">info@passovista.com</span>
              </li>
            </ul>
            <div className="mt-6">
              <h4 className="text-gold text-xs font-semibold tracking-wider mb-2">
                {t("newsletter")}
              </h4>
              <p className="text-xs text-white/50 mb-3">{t("newsletterDesc")}</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder={t("emailPlaceholder")}
                  className="flex-1 bg-white/10 border border-white/20 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-gold"
                />
                <button className="bg-gold px-3 py-2 text-navy hover:bg-gold-light transition-colors">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4 px-4 py-4 lg:px-8">
          <p className="text-xs text-white/40">{t("copyright")}</p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-white/40 hover:text-gold transition-colors">
              {t("privacy")}
            </a>
            <a href="#" className="text-xs text-white/40 hover:text-gold transition-colors">
              {t("terms")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
