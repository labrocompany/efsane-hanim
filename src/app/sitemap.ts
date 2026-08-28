import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

export const dynamic = "force-static";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://labrocompany.github.io/efsane-hanim";

const paths = [
  "",
  "/hakkimizda",
  "/hizmetlerimiz",
  "/vatandaslik-sureci",
  "/blog",
  "/iletisim",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.8,
    }))
  );
}
