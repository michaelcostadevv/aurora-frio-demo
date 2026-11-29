// Card de serviço: poster estático; o vídeo curto só carrega no hover/foco
// Vídeo curto em loop: só carrega e toca quando o card entra na tela (pausa ao sair).
import Link from "next/link";
import type { Service } from "@/data/demo";
import LazyVideo from "./LazyVideo";

export default function ServiceCard({ s, tag, delay = 0, as: H = "h3" }: { s: Service; tag?: string; delay?: number; as?: "h2" | "h3" }) {
  return (
    <Link href={`/servicos/${s.slug}`} className="svc" data-hover-video data-reveal style={{ ["--d" as string]: `${delay}s` }}>
      {tag && <span className="svc__tag">{tag}</span>}
      <LazyVideo name={s.video} posterName={s.poster} alt={s.posterAlt} mode="inview" sizes="(min-width: 980px) 33vw, (min-width: 640px) 50vw, 100vw" />
      <div className="svc__body">
        <H>{s.name}</H>
        <p>{s.short}</p>
        <span className="svc__more">Ver {s.name.toLowerCase()}</span>
      </div>
    </Link>
  );
}
