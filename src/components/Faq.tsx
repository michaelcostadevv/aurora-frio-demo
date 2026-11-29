// FAQ em acordeão com <details>/<summary>: acessível por teclado, funciona sem JS
// e o texto das respostas fica no HTML (indexável). JSON-LD FAQPage incluso.
import { faqLd } from "@/lib/seo";
import JsonLd from "./JsonLd";

export default function Faq({ items, headingLevel = 3 }: { items: { q: string; a: string }[]; headingLevel?: 3 | 4 }) {
  const H = `h${headingLevel}` as "h3" | "h4";
  return (
    <div className="faq">
      {items.map((it) => (
        <details key={it.q} className="faq__item" data-reveal>
          <summary><H className="faq__q">{it.q}</H><span className="faq__icon" aria-hidden="true" /></summary>
          <div className="faq__a"><p>{it.a}</p></div>
        </details>
      ))}
      <JsonLd data={faqLd(items)} />
    </div>
  );
}
