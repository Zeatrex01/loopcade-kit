import { sdk } from '../engine';

/** The SDK prefers the site locale, then the browser language. */
export const isEN = (): boolean => sdk().host?.language !== 'tr';

/** Every game text in two languages: t('Turkish', 'English'). */
export const t = (tr: string, en: string): string => (isEN() ? en : tr);

/** Fits text into maxW (no overflow on a 360 px phone). */
export function fitText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, weight: number, size: number): void {
  let s = size;
  ctx.font = `${weight} ${s}px system-ui, sans-serif`;
  while (s > 10 && ctx.measureText(text).width > maxW) { s -= 1; ctx.font = `${weight} ${s}px system-ui, sans-serif`; }
  ctx.fillText(text, x, y);
}
