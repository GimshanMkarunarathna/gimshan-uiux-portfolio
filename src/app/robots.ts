import type { MetadataRoute } from "next";
import { me } from "@/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }],
    sitemap: `${me.site}/sitemap.xml`,
  };
}
