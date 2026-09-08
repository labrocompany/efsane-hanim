"use client";

import { useTranslations } from "next-intl";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useContactSettings } from "@/lib/useContactSettings";
import type { ContactSettings } from "@/lib/types";

export function ContactDetails({ fallback }: { fallback: ContactSettings }) {
  const t = useTranslations("contact");
  const settings = useContactSettings(fallback);

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold shrink-0">
          <Phone className="h-5 w-5" />
        </div>
        <div>
          <p className="text-navy font-semibold text-sm">{settings.phone}</p>
          <p className="text-navy/60 text-xs">{t("phoneHours")}</p>
        </div>
      </div>
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold shrink-0">
          <MessageCircle className="h-5 w-5" />
        </div>
        <div>
          <p className="text-navy font-semibold text-sm">{settings.phone}</p>
          <p className="text-navy/60 text-xs">{t("whatsappAvailable")}</p>
        </div>
      </div>
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold shrink-0">
          <Mail className="h-5 w-5" />
        </div>
        <div>
          <p className="text-navy font-semibold text-sm">{settings.email}</p>
        </div>
      </div>
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold shrink-0">
          <MapPin className="h-5 w-5" />
        </div>
        <div>
          <p className="text-navy font-semibold text-sm">{settings.address}</p>
        </div>
      </div>
    </div>
  );
}
