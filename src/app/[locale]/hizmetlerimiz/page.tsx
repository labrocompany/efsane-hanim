import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Check,
  Globe,
  HeartHandshake,
  Plane,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { images } from "@/lib/images";

export default async function ServicesPage({
  params,
}: PageProps<"/[locale]/hizmetlerimiz">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const nav = await getTranslations("nav");
  const common = await getTranslations("common");

  const services = [
    { image: images.service1, icon: <Building2 className="h-6 w-6" />, title: t("service1Title"), desc: t("service1Desc") },
    { image: images.service2, icon: <Shield className="h-6 w-6" />, title: t("service2Title"), desc: t("service2Desc") },
    { image: images.service3, icon: <Star className="h-6 w-6" />, title: t("service3Title"), desc: t("service3Desc") },
    { image: images.service4, icon: <HeartHandshake className="h-6 w-6" />, title: t("service4Title"), desc: t("service4Desc") },
    { image: images.service5, icon: <Plane className="h-6 w-6" />, title: t("service5Title"), desc: t("service5Desc") },
  ];

  return (
    <>
      <PageHero
        image={images.heroIstanbul}
        breadcrumbHome={nav("home")}
        breadcrumbCurrent={t("breadcrumb")}
        label={t("heroLabel")}
        title={t("heroTitle")}
        description={t("heroDesc")}
        consultantImage={images.consultant}
        consultantName={common("founderName")}
        consultantTitle={common("founderTitle")}
        features={[
          { icon: <Shield className="h-6 w-6" />, label: t("feature1") },
          { icon: <Star className="h-6 w-6" />, label: t("feature2") },
          { icon: <Users className="h-6 w-6" />, label: t("feature3") },
          { icon: <Globe className="h-6 w-6" />, label: t("feature4") },
        ]}
      />

      <section className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gold text-center mb-4">
            {t("servicesTitle")}
          </h2>
          <p className="text-white/60 text-center mb-12 max-w-2xl mx-auto">
            {t("servicesDesc")}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.title} className="bg-navy-dark border border-white/10 overflow-hidden group hover:border-gold/30 transition-colors">
                <div className="relative h-40">
                  <Image src={service.image} alt={service.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <div className="text-gold mb-3">{service.icon}</div>
                  <h3 className="text-gold font-semibold text-sm mb-2">{service.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">{service.desc}</p>
                  <button className="flex h-8 w-8 items-center justify-center rounded-full border border-gold text-gold hover:bg-gold hover:text-navy transition-colors">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-navy mb-4">{t("whyTitle")}</h2>
              <p className="text-navy/60 text-sm mb-6">{t("whyDesc")}</p>
              <ul className="space-y-3">
                {[t("why1"), t("why2"), t("why3"), t("why4"), t("why5")].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-navy/70 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-64 lg:h-80">
              <Image src={images.worldMap} alt="" fill className="object-contain opacity-30" />
            </div>
            <div className="bg-navy p-8 text-center">
              <h3 className="font-serif text-xl font-bold text-gold mb-4">{t("whyCtaTitle")}</h3>
              <Button href="/iletisim" variant="gold" showArrow>
                {common("freeConsultation")}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-navy text-center mb-12">
            {t("processTitle")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { num: "01", title: t("process1Title"), desc: t("process1Desc") },
              { num: "02", title: t("process2Title"), desc: t("process2Desc") },
              { num: "03", title: t("process3Title"), desc: t("process3Desc") },
              { num: "04", title: t("process4Title"), desc: t("process4Desc") },
              { num: "05", title: t("process5Title"), desc: t("process5Desc") },
              { num: "06", title: t("process6Title"), desc: t("process6Desc") },
            ].map((step) => (
              <div key={step.num} className="text-center">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold text-gold font-serif text-xl font-bold mb-4">
                  {step.num}
                </div>
                <h3 className="text-navy font-semibold text-sm mb-2">{step.title}</h3>
                <p className="text-navy/60 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-4">
            <a
              href={`https://wa.me/${common("phoneNumber").replace(/\D/g, "")}`}
              className="flex items-center justify-center gap-3 border border-white/20 text-white py-4 px-6 text-sm font-semibold hover:border-gold hover:text-gold transition-colors"
            >
              {t("ctaWhatsapp")}
            </a>
            <a
              href={`tel:${common("phoneNumber").replace(/\s/g, "")}`}
              className="flex items-center justify-center gap-3 border border-white/20 text-white py-4 px-6 text-sm font-semibold hover:border-gold hover:text-gold transition-colors"
            >
              {t("ctaCall")} {common("phoneNumber")}
            </a>
            <Button href="/iletisim" variant="gold" className="justify-center w-full">
              {t("ctaSchedule")}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
