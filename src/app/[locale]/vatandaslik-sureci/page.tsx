import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import {
  Building2,
  Check,
  Clock,
  FileText,
  Globe,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBar } from "@/components/sections/StatsBar";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";
import { images } from "@/lib/images";

export default async function CitizenshipPage({
  params,
}: PageProps<"/[locale]/vatandaslik-sureci">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("citizenship");
  const nav = await getTranslations("nav");
  const common = await getTranslations("common");

  return (
    <>
      <PageHero
        image={images.heroIstanbul}
        breadcrumbHome={nav("home")}
        breadcrumbCurrent={t("breadcrumb")}
        title={
          <>
            <span className="text-gold">{t("heroTitle")}</span> {t("heroTitleEnd")}
          </>
        }
        subtitle={t("heroSubtitle")}
        description={t("heroDesc")}
        consultantImage={images.consultant}
        consultantName={common("founderName")}
        consultantTitle={common("founderTitle")}
        features={[
          { icon: <Shield className="h-6 w-6" />, label: t("feature1") },
          { icon: <Clock className="h-6 w-6" />, label: t("feature2") },
          { icon: <Star className="h-6 w-6" />, label: t("feature3") },
          { icon: <Check className="h-6 w-6" />, label: t("feature4") },
        ]}
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-navy text-center mb-4">
            {t("processTitle")}
          </h2>
          <p className="text-navy/60 text-center mb-12">{t("processDesc")}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { num: "01", icon: <Users className="h-6 w-6" />, title: t("step1Title"), desc: t("step1Desc") },
              { num: "02", icon: <Building2 className="h-6 w-6" />, title: t("step2Title"), desc: t("step2Desc") },
              { num: "03", icon: <FileText className="h-6 w-6" />, title: t("step3Title"), desc: t("step3Desc") },
              { num: "04", icon: <FileText className="h-6 w-6" />, title: t("step4Title"), desc: t("step4Desc") },
              { num: "05", icon: <Shield className="h-6 w-6" />, title: t("step5Title"), desc: t("step5Desc") },
              { num: "06", icon: <Star className="h-6 w-6" />, title: t("step6Title"), desc: t("step6Desc") },
            ].map((step) => (
              <div key={step.num} className="bg-cream border border-cream-dark p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy font-serif font-bold text-sm">
                    {step.num}
                  </span>
                  <div className="text-gold">{step.icon}</div>
                </div>
                <h3 className="text-navy font-semibold text-sm mb-2">{step.title}</h3>
                <p className="text-navy/60 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-navy p-8">
              <h2 className="font-serif text-2xl font-bold text-gold mb-6">{t("whyTitle")}</h2>
              <ul className="space-y-3">
                {[t("why1"), t("why2"), t("why3"), t("why4"), t("why5"), t("why6")].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-white/70 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 border border-cream-dark">
              <h2 className="font-serif text-2xl font-bold text-navy mb-6">{t("whoTitle")}</h2>
              {[
                { icon: <Users className="h-6 w-6" />, title: t("who1Title"), desc: t("who1Desc") },
                { icon: <Users className="h-6 w-6" />, title: t("who2Title"), desc: t("who2Desc") },
                { icon: <Users className="h-6 w-6" />, title: t("who3Title"), desc: t("who3Desc") },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 mb-6 last:mb-0">
                  <div className="text-gold shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-navy font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-navy/60 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div>
              <p className="text-white/60 text-sm mb-2">{t("investmentTitle")}</p>
              <p className="font-serif text-3xl font-bold text-gold">{t("investmentAmount")}</p>
            </div>
            <div>
              <p className="text-white/70 text-sm leading-relaxed">{t("investmentDesc")}</p>
            </div>
            <div className="flex items-center gap-6">
              <Button href="/projeler" variant="outline" showArrow>
                {t("investmentCta")}
              </Button>
              <div className="relative h-24 w-32 hidden md:block">
                <Image src={images.buildings} alt="" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsBar
        dark={false}
        stats={[
          { value: t("stat1Value"), label: t("stat1Label"), icon: <Clock className="h-6 w-6" /> },
          { value: t("stat2Value"), label: t("stat2Label"), icon: <Shield className="h-6 w-6" /> },
          { value: t("stat3Value"), label: t("stat3Label"), icon: <Users className="h-6 w-6" /> },
          { value: t("stat4Value"), label: t("stat4Label"), icon: <Globe className="h-6 w-6" /> },
        ]}
      />

      <FAQAccordion
        title={t("faqTitle")}
        items={[
          { question: t("faq1Q"), answer: t("faq1A") },
          { question: t("faq2Q"), answer: t("faq2A") },
          { question: t("faq3Q"), answer: t("faq3A") },
          { question: t("faq4Q"), answer: t("faq4A") },
          { question: t("faq5Q"), answer: t("faq5A") },
          { question: t("faq6Q"), answer: t("faq6A") },
        ]}
      />

      <CTASection
        title={t("ctaTitle")}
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
