/** The post author shown under the title. */
export interface Author {
  name: string;
  role: string;
  /** Portrait URL; without it the avatar is a neutral tinted circle. */
  photo?: string;
  photoAlt?: string;
}

/** Sample author used when no `author` is passed. */
export const sampleAuthor: Author = {
  name: 'Alex Morgan',
  role: 'Content Lead',
};
