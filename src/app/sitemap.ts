import type { MetadataRoute } from "next";
import { all, me } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = me.site.replace(/\/$/, "");
  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...all.map((p) => ({
      url: `${base}/work/${p.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
