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
