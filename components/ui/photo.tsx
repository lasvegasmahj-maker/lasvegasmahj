import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

interface PhotoProps {
  src: string;
  alt: string;
  /** The file's real pixel size. */
  width: number;
  height: number;
  /** Crop to this shape, for example "4 / 3". Leave out to show the whole photo. */
  ratio?: string;
  /** Which part of the photo to keep when cropping, for example "center 30%". */
  focus?: string;
  sizes?: string;
  caption?: ReactNode;
  /** Only for the one photo at the top of a page. */
  priority?: boolean;
  className?: string;
}

export default function Photo({ src, alt, width, height, ratio, focus, sizes = "(max-width: 860px) 100vw, 520px", caption, priority, className }: PhotoProps) {
  const style = { "--natural": `${width} / ${height}`, ...(ratio ? { "--ratio": ratio } : {}), ...(focus ? { "--focus": focus } : {}) } as CSSProperties;
  return (
    <figure className={`photo-frame${className ? ` ${className}` : ""}`} style={style}>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} fetchPriority={priority ? "high" : undefined} />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
