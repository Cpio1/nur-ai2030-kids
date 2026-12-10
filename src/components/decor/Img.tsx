import { asset } from "@/lib/asset";
import type { CSSProperties } from "react";

type Props = {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
};

/** Статичное изображение из /public с учётом basePath, ленивой загрузкой и размерами (без layout shift). */
export function Img({ src, alt = "", width = 256, height = 256, className, style, priority }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(src)}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
      className={className}
      style={style}
    />
  );
}

/** Декоративная картинка в абсолютно позиционированной обёртке (не перехватывает клики). */
export function Deco({
  src,
  className = "",
  style,
  priority,
  imgClassName = "h-auto w-full",
}: {
  src: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  imgClassName?: string;
}) {
  return (
    <div className={`decor absolute ${className}`} style={style} aria-hidden="true">
      <Img src={src} priority={priority} className={imgClassName} />
    </div>
  );
}
