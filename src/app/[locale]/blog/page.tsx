import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { BlogPostsSection } from "@/components/blog/BlogPostsSection";
import { images } from "@/lib/images";

export default async function BlogPage({
  params,
}: PageProps<"/[locale]/blog">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const nav = await getTranslations("nav");
  const common = await getTranslations("common");
  const footer = await getTranslations("footer");

  const categories = [
    { label: t("categoryAll"), count: 32 },
    { label: t("categoryCitizenship"), count: 10 },
    { label: t("categoryRealEstate"), count: 9 },
    { label: t("categoryLife"), count: 5 },
    { label: t("categoryRegions"), count: 4 },
    { label: t("categoryGuide"), count: 2 },
    { label: t("categoryTax"), count: 2 },
  ];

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
            <span className="text-gold">{t("heroTitleHighlight")}</span>
          </>
        }
        description={t("heroDesc")}
      />

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-2xl font-bold text-navy">{t("latestPosts")}</h2>
                <span className="text-gold text-sm font-semibold flex items-center gap-1 cursor-pointer hover:gap-2 transition-all">
                  {common("viewAllPosts")}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
              <BlogPostsSection />
            </div>

            <aside className="space-y-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t("searchPlaceholder")}
                  className="w-full bg-white border border-cream-dark px-4 py-3 pr-10 text-sm text-navy placeholder:text-navy/40 focus:outline-none focus:border-gold"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy/40" />
              </div>

              <div className="bg-white border border-cream-dark p-6">
                <h3 className="font-serif text-lg font-bold text-navy mb-4">{t("categoriesTitle")}</h3>
                <ul className="space-y-2">
                  {categories.map((cat) => (
                    <li key={cat.label}>
                      <button className="flex w-full items-center justify-between text-sm text-navy/70 hover:text-gold transition-colors py-1">
                        {cat.label}
                        <span className="text-navy/40 text-xs">({cat.count})</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-navy p-6 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <Image src={images.heroIstanbul} alt="" fill className="object-cover" />
                </div>
                <div className="relative">
                  <h3 className="font-serif text-lg font-bold text-gold mb-3">{t("sidebarCtaTitle")}</h3>
                  <p className="text-white/60 text-sm mb-4 leading-relaxed">{t("sidebarCtaDesc")}</p>
                  <Button href="/iletisim" variant="gold" showArrow className="w-full justify-center">
                    {t("sidebarCtaButton")}
                  </Button>
                </div>
              </div>

              <div className="bg-white border border-cream-dark p-6">
                <h3 className="font-serif text-lg font-bold text-navy mb-2">{footer("newsletter")}</h3>
                <p className="text-navy/60 text-sm mb-4">{footer("newsletterDesc")}</p>
                <div className="flex">
                  <input
                    type="email"
                    placeholder={footer("emailPlaceholder")}
                    className="flex-1 border border-cream-dark px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  />
                  <button className="bg-gold px-3 py-2 text-navy hover:bg-gold-light transition-colors">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="relative bg-navy py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src={images.heroIstanbul} alt="" fill className="object-cover opacity-20" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-white mb-4">{t("ctaTitle")}</h2>
              <p className="text-white/60 mb-6">{t("ctaDesc")}</p>
              <Button href="/iletisim" variant="gold" showArrow>
                {common("freeConsultation")}
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                t("ctaFeature1"),
                t("ctaFeature2"),
                t("ctaFeature3"),
                t("ctaFeature4"),
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 border border-white/20 p-4">
                  <div className="h-2 w-2 rounded-full bg-gold shrink-0" />
                  <span className="text-white/70 text-xs font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
