import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import {
  Award,
  Globe,
  Heart,
  MapPin,
  Quote,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { images } from "@/lib/images";

export default async function AboutPage({
  params,
}: PageProps<"/[locale]/hakkimizda">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const nav = await getTranslations("nav");
  const common = await getTranslations("common");

  return (
    <>
      <PageHero
        image={images.heroIstanbul}
        breadcrumbHome={nav("home")}
        breadcrumbCurrent={t("breadcrumb")}
        label={t("heroLabel")}
        title={
          <>
            {t("heroTitle")}{" "}
            <span className="text-gold">{t("heroTitleEnd")}</span>
          </>
        }
        description={t("heroDesc")}
        consultantImage={images.consultant}
        consultantName={common("founderName")}
        consultantTitle={common("founderTitle")}
        features={[
          { icon: <Star className="h-6 w-6" />, label: t("feature1") },
          { icon: <MapPin className="h-6 w-6" />, label: t("feature2") },
          { icon: <Award className="h-6 w-6" />, label: t("feature3") },
          { icon: <Globe className="h-6 w-6" />, label: t("feature4") },
        ]}
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Quote className="h-10 w-10 text-gold mb-4" />
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy leading-relaxed">
                {t("quoteTitle")}
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: <Users className="h-6 w-6" />, title: t("card1Title"), desc: t("card1Desc") },
                { icon: <Shield className="h-6 w-6" />, title: t("card2Title"), desc: t("card2Desc") },
                { icon: <Award className="h-6 w-6" />, title: t("card3Title"), desc: t("card3Desc") },
                { icon: <Heart className="h-6 w-6" />, title: t("card4Title"), desc: t("card4Desc") },
              ].map((card) => (
                <div key={card.title} className="bg-white p-6 border border-cream-dark">
                  <div className="text-gold mb-3">{card.icon}</div>
                  <h3 className="text-navy font-semibold text-sm mb-2">{card.title}</h3>
                  <p className="text-navy/60 text-sm leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gold text-center mb-4">
            {t("approachTitle")}
          </h2>
          <p className="text-white/60 text-center mb-12 max-w-2xl mx-auto">
            {t("approachDesc")}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { num: "01", title: t("approach1Title"), desc: t("approach1Desc") },
              { num: "02", title: t("approach2Title"), desc: t("approach2Desc") },
              { num: "03", title: t("approach3Title"), desc: t("approach3Desc") },
              { num: "04", title: t("approach4Title"), desc: t("approach4Desc") },
              { num: "05", title: t("approach5Title"), desc: t("approach5Desc") },
            ].map((step) => (
              <div key={step.num} className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold font-serif text-lg font-bold mb-4">
                  {step.num}
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{step.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-navy mb-6">
                {t("whyTurkeyTitle")}
              </h2>
              <ul className="space-y-4">
                {[
                  t("whyTurkey1"),
                  t("whyTurkey2"),
                  t("whyTurkey3"),
                  t("whyTurkey4"),
                  t("whyTurkey5"),
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-navy/70 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[images.maidenTower, images.cityscape, images.passport, images.family].map(
                (img, i) => (
                  <div key={i} className="relative h-40 overflow-hidden">
                    <Image src={img} alt="" fill className="object-cover" />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
          <p className="font-serif text-xl md:text-2xl text-white leading-relaxed">
            {t("closingCta")}
          </p>
        </div>
      </section>
    </>
  );
}
