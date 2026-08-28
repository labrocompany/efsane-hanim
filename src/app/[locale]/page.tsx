import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import {
  Building2,
  Globe,
  MapPin,
  Shield,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsBar } from "@/components/sections/StatsBar";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { CTASection } from "@/components/sections/CTASection";
import { images } from "@/lib/images";

export default async function HomePage({
  params,
}: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const common = await getTranslations("common");
  return (
    <>
      <section className="relative bg-navy overflow-hidden min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <Image src={images.heroIstanbul} alt="" fill className="object-cover opacity-30" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/60" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                {t("heroTitle")}{" "}
                <span className="text-gold">{t("heroTitleHighlight")}</span>{" "}
                {t("heroTitleEnd")}
              </h1>
              <p className="text-white/70 text-base leading-relaxed mb-8 max-w-lg">
                {t("heroDesc")}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Button href="/iletisim" variant="gold" showArrow>
                  {t("heroCta1")}
                </Button>
                <Button href="/projeler" variant="outline" showArrow>
                  {t("heroCta2")}
                </Button>
              </div>
              <div className="flex flex-wrap gap-6">
                {[
                  { icon: <MapPin className="h-5 w-5" />, label: t("heroFeature1") },
                  { icon: <Shield className="h-5 w-5" />, label: t("heroFeature2") },
                  { icon: <Users className="h-5 w-5" />, label: t("heroFeature3") },
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-gold">
                    {f.icon}
                    <span className="text-xs text-white/70">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative h-[550px]">
                <Image
                  src={images.consultant}
                  alt={common("founderName")}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="absolute bottom-8 right-0 bg-navy/90 border border-gold/30 px-6 py-4">
                <p className="text-gold font-serif text-lg italic">{common("founderName")}</p>
                <p className="text-white/70 text-sm">{common("founderTitle")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsBar
        stats={[
          { value: t("stats1Value"), label: t("stats1Label"), icon: <Users className="h-6 w-6" /> },
          { value: t("stats2Value"), label: t("stats2Label"), icon: <Building2 className="h-6 w-6" /> },
          { value: t("stats3Value"), label: t("stats3Label"), icon: <Globe className="h-6 w-6" /> },
          { value: t("stats4Value"), label: t("stats4Label"), icon: <Shield className="h-6 w-6" /> },
        ]}
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                title={t("stepsTitle")}
                highlight={t("stepsTitleHighlight")}
                subtitle={t("stepsDesc")}
                align="left"
              />
              <Button href="/vatandaslik-sureci" variant="gold" showArrow>
                {t("stepsCta")}
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { num: "01", title: t("step1Title"), desc: t("step1Desc") },
                { num: "02", title: t("step2Title"), desc: t("step2Desc") },
                { num: "03", title: t("step3Title"), desc: t("step3Desc") },
                { num: "04", title: t("step4Title"), desc: t("step4Desc") },
              ].map((step) => (
                <div key={step.num} className="border border-cream-dark p-6">
                  <span className="text-gold font-serif text-2xl font-bold">{step.num}</span>
                  <h3 className="text-navy font-semibold mt-2 mb-2">{step.title}</h3>
                  <p className="text-navy/60 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProjectGrid
        title={t("projectsTitle")}
        description={t("projectsDesc")}
        viewAllLabel={common("viewAll")}
        projects={[
          {
            image: images.project1,
            location: t("project1Location"),
            name: t("project1Name"),
            description: t("project1Desc"),
            price: t("project1Price"),
          },
          {
            image: images.project2,
            location: t("project2Location"),
            name: t("project2Name"),
            description: t("project2Desc"),
            price: t("project2Price"),
          },
          {
            image: images.project3,
            location: t("project3Location"),
            name: t("project3Name"),
            description: t("project3Desc"),
            price: t("project3Price"),
          },
          {
            image: images.project4,
            location: t("project4Location"),
            name: t("project4Name"),
            description: t("project4Desc"),
            price: t("project4Price"),
          },
        ]}
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src={images.founder}
                alt={common("founderName")}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-gold text-sm font-semibold tracking-wider mb-2">
                {common("founderLabel")}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">
                {common("founderName").toUpperCase()}
              </h2>
              <p className="text-navy/70 text-base leading-relaxed mb-6">
                {t("founderDesc")}
              </p>
              <blockquote className="border-l-4 border-gold pl-4 italic text-navy/80 mb-8">
                &ldquo;{t("founderQuote")}&rdquo;
              </blockquote>
              <div className="grid grid-cols-2 gap-4">
                {[
                  t("founderFeature1"),
                  t("founderFeature2"),
                  t("founderFeature3"),
                  t("founderFeature4"),
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-gold shrink-0" />
                    <span className="text-sm text-navy/70">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title={t("ctaTitle")}
        description={t("ctaDesc")}
        whatsappLabel={common("whatsapp")}
        callLabel={common("callUs")}
        phoneNumber={common("phoneNumber")}
        formTitle={common("freeConsultation")}
        nameLabel={common("name")}
        emailLabel={common("email")}
        phoneLabel={common("phone")}
        sendLabel={common("send")}
      />
    </>
  );
}
