// Sample copy and item types for the integration pills. Pages pass their own copy as props.
import type { AppGlyphName } from './AppGlyph.astro';

/** One app pill: an original glyph and an invented app name. */
export interface IntegrationApp {
  glyph: AppGlyphName;
  name: string;
}

export const sampleTitle = 'Connections with the tools you love';

/** Ten invented apps (no real brands), shown as two rows of five on desktop. */
export const sampleApps: IntegrationApp[] = [
  { glyph: 'leaf', name: 'Leafline' },
  { glyph: 'check', name: 'Tickwise' },
  { glyph: 'cloud', name: 'Nimbolt' },
  { glyph: 'note', name: 'Inkwell Notes' },
  { glyph: 'bevel', name: 'Bevelry' },
  { glyph: 'chat', name: 'Murmurly' },
  { glyph: 'star', name: 'Starvo' },
  { glyph: 'swirl', name: 'Swirlo' },
  { glyph: 'fox', name: 'Foxlet' },
  { glyph: 'arc', name: 'Anvila' },
];
