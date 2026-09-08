import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Calendar, Mail, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { OfficeInfo } from "@/components/contact/OfficeInfo";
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

  const fallbackSettings = {
    phone: common("phoneNumber"),
    email: t("emailAddress2"),
    address: footer("address"),
    officeDescription: t("officeDesc"),
    mapQuery: "Maslak Istanbul",
  };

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
              <ContactForm />
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-gold mb-6">{t("contactInfoTitle")}</h2>
              <ContactDetails fallback={fallbackSettings} />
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
          <OfficeInfo fallback={fallbackSettings} />
        </div>
      </section>
    </>
  );
}
