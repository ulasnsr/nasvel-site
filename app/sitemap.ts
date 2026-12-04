import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/hizmetler", priority: 0.9 },
  { path: "/laboratuvar", priority: 0.9 },
  { path: "/teklif-al", priority: 0.9 },
  { path: "/sektorler", priority: 0.7 },
  { path: "/hakkimizda", priority: 0.6 },
  { path: "/iletisim", priority: 0.6 },
  { path: "/kvkk", priority: 0.2 },
  { path: "/cerez-politikasi", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
