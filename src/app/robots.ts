// SEO: robots.txt com link para o sitemap.
import type { MetadataRoute } from "next";
import { company } from "@/data/demo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${company.url}/sitemap.xml`,
    host: company.url,
  };
}
