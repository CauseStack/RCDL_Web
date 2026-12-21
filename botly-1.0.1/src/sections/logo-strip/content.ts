/** Types and sample content for the logo strip. Pass your own from the page. */
import type { MarkId } from './marks';

export interface BrandLogo {
  /** Which built-in mark to draw (see marks.ts). */
  mark: MarkId;
  /** Brand name: the wordmark text and the accessible label. */
  name: string;
}

export const defaultCaption = 'Teams behind some of the fastest-growing open-source projects already run on Botly.';

/** Five invented brands with original glyphs (no real trademarks). */
export const defaultLogos: BrandLogo[] = [
  { mark: 'drop', name: 'lumo' },
  { mark: 'swirl', name: 'orbit' },
  { mark: 'node', name: 'Tandem' },
  { mark: 'stack', name: 'northbeam' },
  { mark: 'dots', name: 'Tidewell' },
];
