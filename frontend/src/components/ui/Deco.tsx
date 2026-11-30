/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from 'react';

interface DecoProps {
  src: string;
  className?: string;
  style?: CSSProperties;
}

/** Imagen decorativa (SVG de Figma con width/height propios). Oculta a lectores de pantalla. */
export default function Deco({ src, className, style }: DecoProps) {
  return <img src={src} alt="" aria-hidden="true" className={className} style={style} />;
}
