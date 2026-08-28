import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { images } from "@/lib/images";

export default async function ProjectsPage({
  params,
}: PageProps<"/[locale]/projeler">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const home = await getTranslations("home");
  const nav = await getTranslations("nav");

  const projects = [
    {
      image: images.project1,
      location: home("project1Location"),
      name: home("project1Name"),
      description: home("project1Desc"),
      price: home("project1Price"),
    },
    {
      image: images.project2,
      location: home("project2Location"),
      name: home("project2Name"),
      description: home("project2Desc"),
      price: home("project2Price"),
    },
    {
      image: images.project3,
      location: home("project3Location"),
      name: home("project3Name"),
      description: home("project3Desc"),
      price: home("project3Price"),
    },
    {
      image: images.project4,
      location: home("project4Location"),
      name: home("project4Name"),
      description: home("project4Desc"),
      price: home("project4Price"),
    },
    {
      image: images.buildings,
      location: t("project5Location"),
      name: t("project5Name"),
      description: t("project5Desc"),
      price: t("project5Price"),
    },
    {
      image: images.project2,
      location: t("project6Location"),
      name: t("project6Name"),
      description: t("project6Desc"),
      price: t("project6Price"),
    },
    {
      image: images.project3,
      location: t("project7Location"),
      name: t("project7Name"),
      description: t("project7Desc"),
      price: t("project7Price"),
    },
    {
      image: images.project1,
      location: t("project8Location"),
      name: t("project8Name"),
      description: t("project8Desc"),
      price: t("project8Price"),
    },
  ];

  return (
    <>
      <PageHero
        image={images.heroIstanbul}
        breadcrumbHome={nav("home")}
        breadcrumbCurrent={t("breadcrumb")}
        title={t("heroTitle")}
        description={t("heroDesc")}
      />

      <section className="bg-white py-8 border-b border-cream-dark">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {[t("filterAll"), t("filterIstanbul"), t("filterAntalya"), t("filterIzmir")].map(
              (filter, i) => (
                <button
                  key={filter}
                  className={`px-5 py-2 text-sm font-medium tracking-wider transition-colors ${
                    i === 0
                      ? "bg-gold text-navy"
                      : "border border-cream-dark text-navy/60 hover:border-gold hover:text-gold"
                  }`}
                >
                  {filter}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      <ProjectGrid
        title={home("projectsTitle")}
        description={home("projectsDesc")}
        viewAllLabel=""
        viewAllHref="#"
        projects={projects}
      />
    </>
  );
}
