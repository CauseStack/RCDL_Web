// Photos used by the sample pages. All are free Unsplash photos, hotlinked from
// images.unsplash.com (Unsplash License; credits in PHOTO-CREDITS.md). The people
// shown are not the people named on the pages. Replace an id here to change a
// photo everywhere, or pass your own URL to the section prop.

/** Builds an Unsplash image URL cropped to the given size (2x is handled by the browser zoom). */
export function unsplash(id: string, width: number, height: number): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}

export interface Photo {
  id: string;
  alt: string;
}

/** Portraits (avatars, team cards). */
export const people = {
  whiteShirt: { id: 'photo-1792793534631-f8b6d0027e91', alt: 'Smiling man with a beard and glasses in a white shirt' },
  darrell: { id: 'photo-1724867894307-f600a8dfa290', alt: 'Smiling young man in a light shirt' },
  crossed: { id: 'photo-1733231291455-3c4de1c24e20', alt: 'Smiling man with his arms crossed' },
  denim: { id: 'photo-1791573454766-f6563d0cc6f6', alt: 'Smiling man in a denim shirt' },
  chin: { id: 'photo-1754926981927-af5a20546982', alt: 'Man in a blue shirt with his hand on his chin' },
  navyTee: { id: 'photo-1666358080446-ab9b59c04fd9', alt: 'Smiling man in a navy T-shirt' },
  tee: { id: 'photo-1771584969936-571ef1c3f130', alt: 'Smiling young man in a T-shirt' },
  glasses: { id: 'photo-1701980889802-55ff39e2e973', alt: 'Smiling man with glasses in a checked shirt' },
  suit: { id: 'photo-1600878459138-e1123b37cb30', alt: 'Smiling man in a black suit jacket' },
  curly: { id: 'photo-1762753674498-73ec49feafc4', alt: 'Young man with curly hair' },
  beard: { id: 'photo-1758523671918-cfe797ba54cb', alt: 'Smiling man with short brown hair and a beard' },
  blueShirt: { id: 'photo-1746813627978-02ecacd2e572', alt: 'Smiling man in a blue shirt' },
  bald: { id: 'photo-1579983926774-399a9cb765c3', alt: 'Smiling bald man with a beard' },
  navy: { id: 'photo-1757744705465-ea08b0ddc38a', alt: 'Smiling young man in a navy sweater' },
} satisfies Record<string, Photo>;

/** Office and team scenes (men only). */
export const scenes = {
  office: { id: 'photo-1779970775817-7aa54b34e061', alt: 'Three men working at computers in a bright office' },
  deskPair: { id: 'photo-1791317771433-2b9f9186ae37', alt: 'Two men looking at a laptop together at a desk' },
  team: { id: 'photo-1780733067643-7d8857e0c2d7', alt: 'Five smiling colleagues standing in front of an office building' },
  charts: { id: 'photo-1758519289074-9de36003622b', alt: 'Two colleagues discussing charts on a laptop' },
  laptopCall: { id: 'photo-1739298061758-f950267d6d75', alt: 'A man smiling at his laptop in an office' },
  pairCoding: { id: 'photo-1681569685378-3c18bf84b504', alt: 'Two men working side by side at their laptops' },
  meeting: { id: 'photo-1754531976828-69e42ce4e0d9', alt: 'A team gathered around a table with a laptop' },
} satisfies Record<string, Photo>;

/** Blog and insight covers (no people). */
export const covers = {
  robotTablet: { id: 'photo-1534723328310-e82dad3ee43f', alt: 'A white humanoid robot holding a tablet' },
  robot: { id: 'photo-1485827404703-89b55fcc595e', alt: 'A small white robot in front of a wooden wall' },
  desk: { id: 'photo-1714757917761-a9911e29346f', alt: 'A desk with a computer and a plant by a window' },
  phoneNeon: { id: 'photo-1576176243977-7c62b6472a31', alt: 'A smartphone held up in pink and blue light' },
  phoneGradient: { id: 'photo-1714972384975-fbd4f19b1bb3', alt: 'A smartphone against a bright gradient wall' },
  figures: { id: 'photo-1795006865019-0fba1c437586', alt: 'Carved wooden figures standing in a row' },
  mannequins: { id: 'photo-1559592036-0052501e60f4', alt: 'Two wooden artist mannequins' },
  rocket: { id: 'photo-1457364887197-9150188c107b', alt: 'A rocket launch light trail at dusk' },
} satisfies Record<string, Photo>;

/** Case-study art (3D renders, no people). */
export const art = {
  coinsRibbon: { id: 'photo-1791569913610-f35abd1c63bd', alt: 'Gold coins rolling along colourful ribbons, 3D render' },
  shapes: { id: 'photo-1760008486699-dbc9c319691a', alt: 'Abstract 3D shapes and icons floating around a sphere' },
  coinsArrow: { id: 'photo-1772413438631-a4bc7ccf0f4a', alt: 'Stacks of gold coins with an upward arrow, 3D render' },
  blueWave: { id: 'photo-1653299832314-5d3dc1e5a83c', alt: 'A smooth blue abstract 3D object' },
  violet: { id: 'photo-1671869203911-cdaab14b9811', alt: 'Abstract purple and pink 3D forms' },
  whiteObject: { id: 'photo-1635241161466-541f065683ba', alt: 'A white 3D object on a blue background' },
  chatBubble: { id: 'photo-1637592156141-d41fb6234e71', alt: 'A blue 3D square with a white speech bubble' },
  cloudBall: { id: 'photo-1706696951930-6bc6258767b0', alt: 'A yellow ball resting on a blue 3D cloud' },
  balls: { id: 'photo-1706588465813-bd9939a3b73e', alt: 'Colourful 3D balls and a doughnut shape' },
} satisfies Record<string, Photo>;
