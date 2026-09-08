"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useContactSettings } from "@/lib/useContactSettings";
import { images } from "@/lib/images";
import type { ContactSettings } from "@/lib/types";

export function OfficeInfo({ fallback }: { fallback: ContactSettings }) {
  const t = useTranslations("contact");
  const settings = useContactSettings(fallback);

  return (
    <div className="grid lg:grid-cols-3 gap-8 items-center">
      <div className="relative h-64 lg:h-80">
        <iframe
          src={`https://maps.google.com/maps?q=${encodeURIComponent(
            settings.mapQuery
          )}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          title="Office Location"
        />
      </div>
      <div className="relative h-64 lg:h-80">
        <Image src={images.office} alt="Office" fill className="object-cover" />
      </div>
      <div className="bg-cream p-8">
        <h2 className="font-serif text-2xl font-bold text-gold mb-4">{t("officeTitle")}</h2>
        <p className="text-navy/60 text-sm mb-4">{settings.address}</p>
        <p className="text-navy/70 text-sm leading-relaxed">{settings.officeDescription}</p>
      </div>
    </div>
  );
}
