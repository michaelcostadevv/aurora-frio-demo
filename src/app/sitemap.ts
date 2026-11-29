// SEO: sitemap.xml gerado automaticamente no build com todas as rotas públicas.
import type { MetadataRoute } from "next";
import { posts, services } from "@/data/demo";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = [
    { path: "/", priority: 1 },
    { path: "/servicos", priority: 0.9 },
    { path: "/sobre", priority: 0.6 },
    { path: "/contato", priority: 0.8 },
    { path: "/blog", priority: 0.5 },
    { path: "/privacidade", priority: 0.2 },
  ];
  return [
    ...fixed.map((r) => ({ url: abs(r.path), lastModified: now, changeFrequency: "monthly" as const, priority: r.priority })),
    ...services.map((s) => ({ url: abs(`/servicos/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: abs(`/blog/${p.slug}`), lastModified: new Date(p.date), changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
