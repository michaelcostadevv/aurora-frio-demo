// Breadcrumb visível + JSON-LD BreadcrumbList (SEO).
import Link from "next/link";
import { breadcrumbLd } from "@/lib/seo";
import JsonLd from "./JsonLd";

export default function Breadcrumb({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Início", path: "/" }, ...items];
  return (
    <>
      <nav className="breadcrumb" aria-label="Você está em">
        <ol>
          {all.map((it, i) =>
            i < all.length - 1 ? (
              <li key={it.path}><Link href={it.path}>{it.name}</Link></li>
            ) : (
              <li key={it.path} aria-current="page">{it.name}</li>
            ),
          )}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(all)} />
    </>
  );
}
