import { asset } from "@/lib/media";

// Imagem WebP com srcset (640/1280/1920), lazy loading e dimensões fixas (CLS).
type Props = {
  name: string; // arquivo em /public/images sem extensão
  alt: string;
  sizes?: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  parallax?: number;
};
export default function Picture({ name, alt, sizes = "100vw", className, width = 1600, height = 900, priority, parallax }: Props) {
  return (
    <img
      className={className}
      src={asset(`/images/${name}.webp`)}
      srcSet={`${asset(`/images/${name}-640.webp`)} 640w, ${asset(`/images/${name}.webp`)} 1600w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(parallax ? { "data-parallax": String(parallax) } : {})}
    />
  );
}
