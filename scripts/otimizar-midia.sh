#!/usr/bin/env bash
# =====================================================================
# Otimiza as mídias geradas no Google Flow (flow-originais/) para a web.
# Saída: public/video/*.mp4 (H.264) + *.webm (VP9) e public/images/**/*.webp
# Uso: npm run media   (requer ffmpeg no PATH)
#
# Metas de desempenho:
#  - hero (mp4 e webm) ≤ 3 MB cada · vídeos de scroll ≤ 2 MB cada
#  - vídeos de scroll com GOP curtíssimo (-g 2 ≈ 1 keyframe a cada 0,08 s)
#    para o scrub quadro a quadro ser suave
#  - todos sem áudio, 24 fps, +faststart
# =====================================================================
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=flow-originais/videos
IMG=flow-originais/imagens
OUT_V=public/video
OUT_P=public/images/posters
OUT_I=public/images
mkdir -p "$OUT_V" "$OUT_P" "$OUT_I"
FF="ffmpeg -v error -y"

# ---------- helpers ----------
poster() { # $1 = vídeo de entrada · $2 = nome · $3 = instante (s)
  $FF -ss "$3" -i "$1" -frames:v 1 -vf "scale=1280:720:flags=lanczos" -c:v libwebp -quality 82 "$OUT_P/$2.webp"
  $FF -ss "$3" -i "$1" -frames:v 1 -vf "scale=640:360:flags=lanczos" -c:v libwebp -quality 78 "$OUT_P/$2-640.webp"
}

loop_video() { # vídeo em loop (cards / fundos): $1 in · $2 nome · $3 início · $4 duração · $5 filtro extra
  local vf="scale=1280:720:flags=lanczos,fps=24${5:+,$5}"
  $FF -ss "$3" -t "$4" -i "$1" -an -vf "$vf" -c:v libx264 -preset slow -crf 27 -profile:v high -pix_fmt yuv420p -movflags +faststart "$OUT_V/$2.mp4"
  $FF -ss "$3" -t "$4" -i "$1" -an -vf "$vf" -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 -deadline good -cpu-used 2 "$OUT_V/$2.webm"
}

scroll_video() { # vídeo controlado pelo scroll: GOP curto, sem B-frames, bitrate limitado (≤ 2 MB)
  local vf="scale=1280:720:flags=lanczos,fps=24"
  $FF -i "$1" -an -t 8 -vf "$vf" -c:v libx264 -preset slow -b:v 1650k -maxrate 1800k -bufsize 1800k -g 2 -keyint_min 2 -bf 0 -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart "$OUT_V/$2.mp4"
  $FF -i "$1" -an -t 8 -vf "$vf" -c:v libvpx-vp9 -b:v 1500k -minrate 1500k -maxrate 1500k -bufsize 3000k -g 2 -row-mt 1 -deadline good -cpu-used 2 "$OUT_V/$2.webm"
}

# ---------- A1 hero: 3 clipes encadeados com crossfade (≈ 21 s), ≤ 3 MB ----------
if ls "$SRC"/A1-hero-*-1080p.mp4 >/dev/null 2>&1; then
  mapfile -t H < <(ls "$SRC"/A1-hero-*-1080p.mp4 | sort)
  n=${#H[@]}
  inputs=(); for f in "${H[@]}"; do inputs+=(-i "$f"); done
  # cadeia de xfade: cada clipe ~7.8 s, transição de 0.8 s
  fc=""; prev="[0:v]"; off=0
  for ((i=0; i<n; i++)); do fc+="[$i:v]scale=1280:720:flags=lanczos,fps=24,setpts=PTS-STARTPTS,format=yuv420p[v$i];"; done
  prev="[v0]"; off=7.0
  for ((i=1; i<n; i++)); do
    fc+="${prev}[v$i]xfade=transition=fade:duration=0.8:offset=$off[x$i];"
    prev="[x$i]"; off=$(awk "BEGIN{print $off+7.0}")
  done
  fc=${fc%;}
  $FF "${inputs[@]}" -filter_complex "$fc" -map "$prev" -an -c:v libx264 -preset slower -b:v 1000k -maxrate 1200k -bufsize 2000k -pix_fmt yuv420p -movflags +faststart "$OUT_V/hero.mp4"
  $FF -i "$OUT_V/hero.mp4" -an -c:v libvpx-vp9 -b:v 950k -row-mt 1 -deadline good -cpu-used 2 "$OUT_V/hero.webm"
  poster "${H[1]}" hero 6.5  # quadro sem texto, com fluxo de ar
  cp "$OUT_P/hero.webp" "$OUT_I/hero-poster.webp"
fi

# ---------- A2/A3 scroll-linked ----------
[ -f "$SRC/A2-instalacao-1080p.mp4" ] && { scroll_video "$SRC/A2-instalacao-1080p.mp4" instalacao-scroll; poster "$SRC/A2-instalacao-1080p.mp4" instalacao-scroll 7.6; }
[ -f "$SRC/A3-corte-interno-1080p.mp4" ] && { scroll_video "$SRC/A3-corte-interno-1080p.mp4" corte-interno-scroll; poster "$SRC/A3-corte-interno-1080p.mp4" corte-interno-scroll 4; }

# ---------- A4–A8 loops de 6 s ----------
[ -f "$SRC/A4-manutencao-1080p.mp4" ]   && { loop_video "$SRC/A4-manutencao-1080p.mp4" manutencao 1 6;    poster "$SRC/A4-manutencao-1080p.mp4" manutencao 2; }
[ -f "$SRC/A5-freezer-1080p.mp4" ]      && { loop_video "$SRC/A5-freezer-1080p.mp4" freezer 1 6;          poster "$SRC/A5-freezer-1080p.mp4" freezer 2; }
[ -f "$SRC/A6-camara-fria-1080p.mp4" ]  && { loop_video "$SRC/A6-camara-fria-1080p.mp4" camara-fria 1 6;  poster "$SRC/A6-camara-fria-1080p.mp4" camara-fria 4; }
[ -f "$SRC/A7-condensadora-1080p.mp4" ] && { loop_video "$SRC/A7-condensadora-1080p.mp4" condensadora 1 6; poster "$SRC/A7-condensadora-1080p.mp4" condensadora 2; }
[ -f "$SRC/A8-emergencia-1080p.mp4" ]   && { loop_video "$SRC/A8-emergencia-1080p.mp4" emergencia 1.5 6;  poster "$SRC/A8-emergencia-1080p.mp4" emergencia 6; }

# ---------- A9 fundo: ping-pong (4 s + 4 s invertido) = loop perfeito de 8 s ----------
if [ -f "$SRC/A9-fundo-ar-1080p.mp4" ]; then
  pp="scale=1280:720:flags=lanczos,fps=24,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0"
  $FF -ss 3.6 -t 4 -i "$SRC/A9-fundo-ar-1080p.mp4" -an -filter_complex "$pp" -c:v libx264 -preset slow -crf 30 -pix_fmt yuv420p -movflags +faststart "$OUT_V/fundo-ar.mp4"
  $FF -ss 3.6 -t 4 -i "$SRC/A9-fundo-ar-1080p.mp4" -an -filter_complex "$pp" -c:v libvpx-vp9 -b:v 0 -crf 42 -row-mt 1 -deadline good -cpu-used 2 "$OUT_V/fundo-ar.webm"
  poster "$SRC/A9-fundo-ar-1080p.mp4" fundo-ar 5
fi

# ---------- A10 imagens de apoio (WebP 1600 + 640) ----------
img() { # $1 in · $2 nome
  $FF -i "$1" -vf "scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900" -c:v libwebp -quality 80 "$OUT_I/$2.webp"
  $FF -i "$1" -vf "scale=640:360:force_original_aspect_ratio=increase,crop=640:360" -c:v libwebp -quality 76 "$OUT_I/$2-640.webp"
}
for name in imagem-equipe imagem-sobre imagem-404; do
  f=$(ls "$IMG/$name".* 2>/dev/null | head -1 || true)
  [ -n "$f" ] && img "$f" "$name"
done
f=$(ls "$IMG"/imagem-og.* 2>/dev/null | head -1 || true)
[ -n "$f" ] && $FF -i "$f" -vf "scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630" -c:v libwebp -quality 85 "$OUT_I/imagem-og.webp"

echo "Tamanhos finais:"
ls -la "$OUT_V" | awk 'NR>1 {printf "  %-28s %6.2f MB\n", $9, $5/1048576}'
