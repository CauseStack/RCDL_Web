/**
 * The five built-in brand marks. Each is drawn in a `width × 64` box: an
 * original glyph plus the brand name as SVG text. `text` places the name
 * (textLength keeps the width the same whatever font loads).
 */
export type MarkId = 'drop' | 'swirl' | 'node' | 'stack' | 'dots';

export interface Mark {
  /** Box width at 64px height. */
  width: number;
  /** Name placement and style. */
  text: { x: number; y: number; size: number; length: number; className: string };
}

export const marks: Record<MarkId, Mark> = {
  /** Coral lowercase wordmark with a small crescent "light" glyph. */
  drop: { width: 135, text: { x: 30, y: 45, size: 38, length: 103, className: 'fill-[#f45d48] font-bold' } },
  /** Blue ring of petals and a dark slate wordmark. */
  swirl: { width: 159, text: { x: 41, y: 44, size: 36, length: 116, className: 'fill-[#262a36] font-semibold' } },
  /** Slate wordmark with an orange connected-node glyph at the end. */
  node: { width: 147, text: { x: 0, y: 43, size: 32, length: 112, className: 'fill-[#33475b] font-bold' } },
  /** Red stacked layers and a navy wordmark. */
  stack: { width: 233, text: { x: 46, y: 44, size: 34, length: 186, className: 'fill-[#0f1a3c] font-semibold' } },
  /** Black dots glyph and a black serif wordmark. */
  dots: { width: 196, text: { x: 62, y: 45, size: 34, length: 134, className: "fill-black font-bold [font-family:Georgia,'Times_New_Roman',serif]" } },
};
