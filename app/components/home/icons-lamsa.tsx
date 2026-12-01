import type { ReactElement } from 'react';

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** أيقونات إكسسوارات SVG محلية. */
export const ACC_ICONS: Record<string, ReactElement> = {
  ring: (<svg viewBox="0 0 64 64" {...S}><circle cx="32" cy="38" r="15" /><path d="M24 18l8-10 8 10-8 8z" /></svg>),
  necklace: (<svg viewBox="0 0 64 64" {...S}><path d="M10 10q4 32 22 32t22-32" /><path d="M32 42l-6 8 6 8 6-8z" /></svg>),
  bag: (<svg viewBox="0 0 64 64" {...S}><rect x="10" y="22" width="44" height="32" rx="6" /><path d="M22 22v-4q0-10 10-10t10 10v4M10 34h44" /></svg>),
  watch: (<svg viewBox="0 0 64 64" {...S}><circle cx="32" cy="32" r="14" /><path d="M32 24v8l5 3M24 18l2-10h12l2 10M24 46l2 10h12l2-10" /></svg>),
  glasses: (<svg viewBox="0 0 64 64" {...S}><circle cx="18" cy="36" r="10" /><circle cx="46" cy="36" r="10" /><path d="M28 34q4-4 8 0M8 34l4-12M56 34l-4-12" /></svg>),
  earring: (<svg viewBox="0 0 64 64" {...S}><circle cx="32" cy="12" r="4" /><path d="M32 16v10M32 26l-9 12 9 16 9-16z" /></svg>),
  scarf: (<svg viewBox="0 0 64 64" {...S}><path d="M14 10h36v14H14zM22 24v26l6-4 6 4 6-4 6 4V24" /></svg>),
  gift: (<svg viewBox="0 0 64 64" {...S}><rect x="10" y="26" width="44" height="28" rx="3" /><path d="M8 18h48v8H8zM32 18v36M32 18q-10-12-16-4t16 4zM32 18q10-12 16-4t-16 4z" /></svg>),
};
