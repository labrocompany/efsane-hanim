import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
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

  const posts = [
    { image: images.blog1, title: t("post1Title"), excerpt: t("post1Excerpt"), category: t("post1Category"), date: t("post1Date") },
    { image: images.blog2, title: t("post2Title"), excerpt: t("post2Excerpt"), category: t("post2Category"), date: t("post2Date") },
    { image: images.blog3, title: t("post3Title"), excerpt: t("post3Excerpt"), category: t("post3Category"), date: t("post3Date") },
    { image: images.blog4, title: t("post4Title"), excerpt: t("post4Excerpt"), category: t("post4Category"), date: t("post4Date") },
    { image: images.blog5, title: t("post5Title"), excerpt: t("post5Excerpt"), category: t("post5Category"), date: t("post5Date") },
    { image: images.blog6, title: t("post6Title"), excerpt: t("post6Excerpt"), category: t("post6Category"), date: t("post6Date") },
  ];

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
              <div className="grid sm:grid-cols-2 gap-6">
                {posts.map((post) => (
                  <article key={post.title} className="bg-white border border-cream-dark overflow-hidden group hover:shadow-lg transition-shadow">
                    <div className="relative h-48 overflow-hidden">
                      <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                      <span className="absolute top-3 left-3 bg-navy text-gold text-xs font-semibold px-3 py-1">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-navy/40 text-xs mb-2">{post.date}</p>
                      <h3 className="text-navy font-semibold text-sm mb-2 leading-snug">{post.title}</h3>
                      <p className="text-navy/60 text-xs leading-relaxed mb-3">{post.excerpt}</p>
                      <a href="#" className="text-gold text-xs font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                        {common("readMore")}
                        <ArrowRight className="h-3 w-3" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
              <div className="flex justify-center gap-2 mt-10">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    className={`h-8 w-8 text-sm font-medium ${n === 1 ? "bg-gold text-navy" : "bg-white text-navy/60 border border-cream-dark hover:border-gold"}`}
                  >
                    {n}
                  </button>
                ))}
                <span className="text-navy/40 px-2">...</span>
                <button className="h-8 w-8 text-sm text-navy/60 border border-cream-dark hover:border-gold">12</button>
                <button className="h-8 w-8 text-navy/60 border border-cream-dark hover:border-gold">
                  <ArrowRight className="h-4 w-4 mx-auto" />
                </button>
              </div>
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
