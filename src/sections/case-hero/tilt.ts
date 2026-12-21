/**
 * Entrance of the wide cover image: it starts tilted back 30deg and 50px lower
 * (seen in 1200px perspective) and settles flat when it enters the view, as on
 * the source. Put it on an element with a `data-enter` attribute;
 * SectionMotion.tsx flips the attribute from `hidden` to `shown`. Without
 * JavaScript, or with reduced motion, the image stays flat.
 */
export const tilt =
  'data-[enter=hidden]:[transform:perspective(1200px)_translateY(50px)_rotateX(30deg)] in-data-[motion=on]:[transition:transform_1.1s_cubic-bezier(0.22,1,0.36,1)_0.35s]';
