import raw from './posts.json';
// Blog posts carried over from the old Wix site. URLs stay at /post/<slug>/ so existing Google rankings keep working.
export type Block = { t: 'p' | 'h2' | 'cta'; html: string } | { t: 'ul'; items: string[] };
export interface Post { slug: string; title: string; date: string; description: string; image: string; alt: string; w: number; h: number; blocks: Block[] }
export const posts = raw as Post[];
export const fmtDate = (d: string) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
// Class pages each post should point readers to
export const postLinks = (slug: string) =>
  slug.includes('kids') ? [{ label: 'Kids Brazilian Jiu-Jitsu classes', href: '/kids/jiu-jitsu/' }, { label: 'All kids classes', href: '/kids/' }]
  : slug.includes('mma') ? [{ label: 'MMA classes in Ipswich', href: '/mma-ipswich/' }, { label: 'K1 kickboxing', href: '/kickboxing-ipswich/' }]
  : [{ label: 'Brazilian Jiu-Jitsu classes in Ipswich', href: '/bjj-ipswich/' }, { label: 'Your first class', href: '/first-class/' }];
