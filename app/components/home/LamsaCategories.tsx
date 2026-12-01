import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { ACC_ICONS } from './icons-lamsa';

export interface LamsaCategoriesData {
  title?: string;
  subtitle?: string;
  [key: string]: unknown;
}

const CATS = [
  { k: 'ring', ar: 'خواتم وأساور', en: 'Rings & bracelets' },
  { k: 'necklace', ar: 'قلائد وسلاسل', en: 'Necklaces' },
  { k: 'bag', ar: 'حقائب يد', en: 'Handbags' },
  { k: 'glasses', ar: 'نظارات', en: 'Sunglasses' },
  { k: 'scarf', ar: 'إيشاربات', en: 'Scarves' },
  { k: 'gift', ar: 'هدايا', en: 'Gifts' },
];

export const LamsaCategories = memo(function LamsaCategories({ data }: { data: LamsaCategoriesData }) {
  return (
    <section className="lamsa-categories">
      <div className="container">
        <header className="lamsa-categories__head">
          <p className="lamsa-kicker">{data.subtitle || 'اختاري لمستك'}</p>
          <h2>{data.title || 'إكسسوارات تكمّل إطلالتك'}</h2>
        </header>
        <div className="lamsa-categories__grid">
          {CATS.map((c) => (
            <Link key={c.en} to="/" className="lamsa-cat">
              <span className="ic">{ACC_ICONS[c.k]}</span>
              <strong>
                <span className="ar">{c.ar}</span>
                <span className="en">{c.en}</span>
              </strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
});
