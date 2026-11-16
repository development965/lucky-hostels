import type { MetadataRoute } from "next";
import { hostels } from "@/lib/data/hostels";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({ url: `${site.url}${path}`, changeFrequency: "monthly", priority });
  return [
    page("/", 1),
    page("/hostels", 0.9),
    ...hostels.map((h) => page(`/hostels/${h.slug}`, 0.9)),
    page("/boys-hostels", 0.8),
    page("/womens-hostels", 0.8),
    page("/locations", 0.7),
    page("/parents", 0.6),
    page("/about", 0.5),
    page("/contact", 0.6),
    page("/visit", 0.6),
  ];
}
