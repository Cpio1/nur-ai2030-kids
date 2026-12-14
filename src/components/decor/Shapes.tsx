import type { CSSProperties } from "react";

/** Пятиконечная мультяшная звёздочка */
export function Star({ className, style, color = "#FFD66B" }: { className?: string; style?: CSSProperties; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        d="M12 2.2c.5 0 .9.3 1.1.7l2.3 4.7 5.1.8c1 .1 1.4 1.4.7 2.1l-3.7 3.6.9 5.1c.2 1-.9 1.8-1.8 1.3L12 18.1l-4.6 2.4c-.9.5-2-.3-1.8-1.3l.9-5.1-3.7-3.6c-.7-.7-.3-2 .7-2.1l5.1-.8 2.3-4.7c.2-.4.6-.7 1.1-.7z"
        fill={color}
        stroke="#30234F22"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Четырёхлучевая искорка */
export function Sparkle({ className, style, color = "#7954D1" }: { className?: string; style?: CSSProperties; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" fill={color} />
    </svg>
  );
}

type StarSpec = { x: string; y: string; s: number; c: string; d: number; kind?: "star" | "sparkle" | "dot" };

/** Россыпь мерцающих звёзд (детерминированная, без случайностей — нет расхождений гидратации) */
export function StarField({ stars, className = "" }: { stars: StarSpec[]; className?: string }) {
  return (
    <div className={`decor absolute inset-0 -z-10 ${className}`} aria-hidden="true">
      {stars.map((st, i) => {
        const style: CSSProperties = {
          left: st.x,
          top: st.y,
          width: st.s,
          height: st.s,
          animationDelay: `${st.d}s`,
        };
        if (st.kind === "dot")
          return <span key={i} className="absolute rounded-full animate-twinkle" style={{ ...style, background: st.c }} />;
        if (st.kind === "sparkle") return <Sparkle key={i} className="absolute animate-twinkle" style={style} color={st.c} />;
        return <Star key={i} className="absolute animate-twinkle" style={style} color={st.c} />;
      })}
    </div>
  );
}

/** Волнообразный разделитель между разделами */
export function Wave({
  fill,
  className = "",
  flip = false,
  variant = 0,
}: {
  fill: string;
  className?: string;
  flip?: boolean;
  variant?: 0 | 1 | 2;
}) {
  const paths = [
    "M0,64 C120,20 240,10 360,34 C520,66 600,110 760,92 C920,74 1000,18 1160,22 C1280,25 1360,52 1440,70 L1440,120 L0,120 Z",
    "M0,80 C160,110 280,30 460,40 C620,50 700,104 880,100 C1060,96 1140,30 1300,36 C1370,39 1410,56 1440,64 L1440,120 L0,120 Z",
    "M0,50 C90,90 200,100 330,74 C480,44 540,12 700,24 C860,36 900,96 1080,98 C1230,100 1340,60 1440,40 L1440,120 L0,120 Z",
  ];
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`decor block w-full h-[var(--wave-h)] ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path d={paths[variant]} fill={fill} />
    </svg>
  );
}

/** Мультяшная CSS-планета с кольцом */
export function CssPlanet({
  size,
  from,
  to,
  ring,
  className = "",
  style,
  spots = true,
}: {
  size: number | string;
  from: string;
  to: string;
  ring?: string;
  className?: string;
  style?: CSSProperties;
  spots?: boolean;
}) {
  return (
    <div className={`decor absolute ${className}`} style={{ width: size, height: size, ...style }} aria-hidden="true">
      <div className="planet h-full w-full" style={{ background: `radial-gradient(circle at 32% 28%, ${from}, ${to} 72%)` }}>
        {spots && (
          <>
            <span className="absolute rounded-full" style={{ left: "58%", top: "22%", width: "16%", height: "16%", background: "#ffffff40" }} />
            <span className="absolute rounded-full" style={{ left: "26%", top: "60%", width: "22%", height: "22%", background: "#00000012" }} />
            <span className="absolute rounded-full" style={{ left: "64%", top: "62%", width: "10%", height: "10%", background: "#00000010" }} />
          </>
        )}
      </div>
      {ring && (
        <div
          className="absolute left-1/2 top-1/2 rounded-[50%]"
          style={{
            width: "170%",
            height: "44%",
            transform: "translate(-50%,-50%) rotate(-16deg)",
            border: `max(4px, 0.06em) solid ${ring}`,
            borderTopColor: "transparent",
            fontSize: typeof size === "number" ? size : 100,
          }}
        />
      )}
    </div>
  );
}

/** Пунктирная орбита */
export function Orbit({ className = "", style, color = "#7954D1" }: { className?: string; style?: CSSProperties; color?: string }) {
  return (
    <div
      className={`decor absolute rounded-full ${className}`}
      style={{ border: `2px dashed ${color}`, opacity: 0.35, ...style }}
      aria-hidden="true"
    />
  );
}

/** Мягкое космическое облако-туманность */
export function Nebula({ className = "", color, style }: { className?: string; color: string; style?: CSSProperties }) {
  return (
    <div
      className={`decor absolute rounded-full blur-3xl ${className}`}
      style={{ background: color, opacity: 0.55, ...style }}
      aria-hidden="true"
    />
  );
}

/* ───────────────────────── Органические формы ─────────────────────────
 * Все пути заданы в системе координат 100×100 и используются двумя способами:
 *  1) <ShapeDefs/> — скрытые <clipPath> (objectBoundingBox) для рамок фото и плашек:
 *     className="clip-cloud" | "clip-flower" | "clip-drop" | ...
 *  2) <Blob kind="cloud" .../> — декоративные SVG-фигурки для фона.
 * Пути детерминированы (без Math.random) — нет расхождений гидратации.
 */

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Цветок / зубчатое солнышко: n лепестков между радиусами rIn и rOut */
function petalPath(n: number, rIn: number, rOut: number, spread = 0.18) {
  const step = (Math.PI * 2) / n;
  const pt = (r: number, a: number) => `${r2(50 + r * Math.cos(a))} ${r2(50 + r * Math.sin(a))}`;
  let d = `M${pt(rIn, -Math.PI / 2)}`;
  for (let k = 0; k < n; k++) {
    const a0 = -Math.PI / 2 + k * step;
    const a1 = a0 + step;
    d += ` C${pt(rOut, a0 + step * spread)} ${pt(rOut, a1 - step * spread)} ${pt(rIn, a1)}`;
  }
  return d + "Z";
}

/** Прямоугольник с волнистым верхним (и при необходимости нижним) краем */
function wavyRectPath(waves: number, amp: number, bottom: boolean) {
  const w = 100 / waves;
  let d = `M0 ${amp}`;
  for (let i = 0; i < waves; i++) d += ` Q${r2(i * w + w / 2)} ${i % 2 ? amp * 2 : 0} ${r2((i + 1) * w)} ${amp}`;
  if (!bottom) return d + " L100 100 L0 100Z";
  d += ` L100 ${100 - amp}`;
  for (let i = waves - 1; i >= 0; i--) d += ` Q${r2(i * w + w / 2)} ${i % 2 ? 100 - amp * 2 : 100} ${r2(i * w)} ${100 - amp}`;
  return d + "Z";
}

export const SHAPES = {
  cloud:
    "M24 94C10 94 1 84 2 72C3 61 11 53 21 53C19 37 31 24 46 26C52 10 71 4 83 15C93 23 97 35 94 46C100 53 101 67 97 78C94 89 85 94 75 94Z",
  flower: petalPath(8, 31, 58),
  sun: petalPath(16, 44, 52, 0.22),
  drop: "M50 2C62 22 93 42 93 66C93 86 74 98 50 98C26 98 7 86 7 66C7 42 38 22 50 2Z",
  blobA: "M53 2C76 1 96 15 98 39C100 63 89 88 64 96C41 103 13 92 5 68C-2 46 8 18 27 8C35 4 44 2 53 2Z",
  blobB: "M38 3C60-2 88 6 96 30C103 51 95 70 84 84C72 99 45 101 25 92C7 84 0 64 2 45C5 24 18 7 38 3Z",
  blobC: "M44 1C66-1 86 9 95 27C103 44 99 64 89 79C78 95 57 101 38 97C18 93 3 78 1 58C-1 36 12 4 44 1Z",
  leaf: "M2 98C2 44 38 2 98 2C98 58 60 98 2 98Z",
  heart:
    "M50 94C22 74 2 56 3 33C4 15 18 4 33 5C42 6 47 12 50 19C53 12 58 6 67 5C82 4 96 15 97 33C98 56 78 74 50 94Z",
  arch: "M2 100V46C2 21 23 2 50 2S98 21 98 46V100Z",
  wavyTop: wavyRectPath(8, 3, false),
  wavy: wavyRectPath(10, 2.5, true),
} as const;

export type ShapeKind = keyof typeof SHAPES;

/** Один раз на странице: SVG-определения clipPath для CSS-классов .clip-* */
export function ShapeDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        {(Object.keys(SHAPES) as ShapeKind[]).map((k) => (
          <clipPath key={k} id={`clip-${k}`} clipPathUnits="objectBoundingBox">
            <path d={SHAPES[k]} transform="scale(0.01)" />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}

/** Декоративная фигурка (облако, цветок, капля, сердечко...) */
export function Blob({
  kind,
  fill = "#fff",
  stroke,
  dashed,
  className = "",
  style,
}: {
  kind: ShapeKind;
  fill?: string;
  stroke?: string;
  dashed?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="-2 -2 104 104" className={`decor ${className}`} style={style} aria-hidden="true" focusable="false">
      <path
        d={SHAPES[kind]}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? 1.6 : undefined}
        strokeDasharray={dashed ? "3 4" : undefined}
        strokeLinecap="round"
        vectorEffect={stroke ? "non-scaling-stroke" : undefined}
      />
    </svg>
  );
}

/** Волнистая линия-подчёркивание для заголовков */
export function Squiggle({ className = "", color = "#FFD66B" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 12" className={`decor ${className}`} aria-hidden="true" focusable="false">
      <path
        d="M3 7C13 1 21 1 31 6S49 11 59 6 77 1 87 6 105 11 117 5"
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Россыпь маленьких цветных кружочков-«конфетти» */
export function Dots({ className = "", colors = ["#FFB9D9", "#A5D8FF", "#FFD66B", "#B8F0D9"] }: { className?: string; colors?: string[] }) {
  const pts = [
    [8, 20, 5], [26, 6, 3], [40, 28, 4], [62, 10, 6], [78, 30, 3], [92, 14, 4], [16, 44, 3], [54, 40, 3],
  ];
  return (
    <svg viewBox="0 0 100 50" className={`decor ${className}`} aria-hidden="true" focusable="false">
      {pts.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={colors[i % colors.length]} />
      ))}
    </svg>
  );
}
