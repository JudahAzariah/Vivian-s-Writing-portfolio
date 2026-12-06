/** Accent colors that make each essay feel distinct. */
import type { Essay } from '../content/site';

export const accentStyles: Record<Essay['accent'], { ring: string; chip: string; dot: string; band: string }> = {
  olive: { ring: 'hover:border-olive', chip: 'bg-sage-light text-olive-dark', dot: 'bg-olive', band: 'bg-olive' },
  mustard: { ring: 'hover:border-mustard', chip: 'bg-mustard-soft/60 text-ink', dot: 'bg-mustard', band: 'bg-mustard' },
  plum: { ring: 'hover:border-plum/60', chip: 'bg-plum/10 text-plum', dot: 'bg-plum', band: 'bg-plum' },
};
