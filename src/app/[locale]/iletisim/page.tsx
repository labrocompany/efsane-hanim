import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { images } from "@/lib/images";

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/iletisim">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const nav = await getTranslations("nav");
  const common = await getTranslations("common");
  const footer = await getTranslations("footer");

  const channels = [
    { icon: <Calendar className="h-6 w-6" />, title: t("channel1Title"), desc: t("channel1Desc") },
    { icon: <Phone className="h-6 w-6" />, title: t("channel2Title"), desc: t("channel2Desc") },
    { icon: <MessageCircle className="h-6 w-6" />, title: t("channel3Title"), desc: t("channel3Desc") },
    { icon: <Mail className="h-6 w-6" />, title: t("channel4Title"), desc: t("channel4Desc") },
  ];

  return (
    <>
      <PageHero
        image={images.heroIstanbul}
        breadcrumbHome={nav("home")}
        breadcrumbCurrent={t("breadcrumb")}
        title={
          <>
            {t("heroTitle")}{" "}
            <span className="text-gold">{t("heroTitleHighlight")}</span>
          </>
        }
        description={t("heroDesc")}
        consultantImage={images.consultant}
        consultantName={common("founderName")}
        consultantTitle={common("founderTitle")}
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy mb-2">{t("formTitle")}</h2>
              <p className="text-navy/60 text-sm mb-6">{t("formDesc")}</p>
              <form className="space-y-4">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy/40" />
                  <input
                    type="text"
                    placeholder={t("fullName")}
                    className="w-full bg-white border border-cream-dark pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy/40" />
                  <input
                    type="email"
                    placeholder={t("emailAddress")}
                    className="w-full bg-white border border-cream-dark pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy/40" />
                  <input
                    type="tel"
                    placeholder={t("phoneNumber")}
                    className="w-full bg-white border border-cream-dark pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <select className="w-full bg-white border border-cream-dark px-4 py-3 text-sm text-navy/60 focus:outline-none focus:border-gold">
                  <option value="">{t("interestArea")}</option>
                  <option value="citizenship">{t("interestOptions.citizenship")}</option>
                  <option value="realEstate">{t("interestOptions.realEstate")}</option>
                  <option value="general">{t("interestOptions.general")}</option>
                </select>
                <textarea
                  placeholder={common("message")}
                  rows={5}
                  className="w-full bg-white border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold resize-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-navy text-white px-8 py-3 text-sm font-semibold tracking-wider hover:bg-navy-dark transition-colors"
                >
                  {common("send")}
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-navy">
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </button>
              </form>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-gold mb-6">{t("contactInfoTitle")}</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-navy font-semibold text-sm">{common("phoneNumber")}</p>
                    <p className="text-navy/60 text-xs">{t("phoneHours")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold shrink-0">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-navy font-semibold text-sm">{common("phoneNumber")}</p>
                    <p className="text-navy/60 text-xs">{t("whatsappAvailable")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-navy font-semibold text-sm">{t("emailAddress2")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-navy font-semibold text-sm">{footer("address")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {channels.map((channel) => (
              <div key={channel.title} className="border border-white/20 p-6 hover:border-gold transition-colors group">
                <div className="text-gold mb-4">{channel.icon}</div>
                <h3 className="text-white font-semibold text-sm mb-2">{channel.title}</h3>
                <p className="text-white/50 text-xs mb-4 leading-relaxed">{channel.desc}</p>
                <ArrowRight className="h-4 w-4 text-gold group-hover:translate-x-1 transition-transform" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="relative h-64 lg:h-80">
              <iframe
                src="https://maps.google.com/maps?q=Maslak+Istanbul&t=&z=13&ie=UTF8&iwloc=&output=embed"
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
              <p className="text-navy/60 text-sm mb-4">{footer("address")}</p>
              <p className="text-navy/70 text-sm leading-relaxed">{t("officeDesc")}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
