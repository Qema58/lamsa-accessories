import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { ACC_ICONS } from './icons-lamsa';

export interface LamsaHeroData {
  title?: string;
  subtitle?: string;
  description?: string;
  button_text?: string;
  button_url?: string;
  second_button_text?: string;
  second_button_url?: string;
  [key: string]: unknown;
}

const TILES = [
  { k: 'ring', ar: 'خواتم', en: 'Rings' },
  { k: 'necklace', ar: 'قلائد', en: 'Necklaces' },
  { k: 'bag', ar: 'حقائب', en: 'Bags' },
  { k: 'earring', ar: 'أقراط', en: 'Earrings' },
  { k: 'watch', ar: 'ساعات', en: 'Watches' },
];

/** هيرو كولاج ثابت، بلا سلايدر. */
export const LamsaHero = memo(function LamsaHero({ data }: { data: LamsaHeroData }) {
  const title = data.title || 'تفاصيل صغيرة، أثر كبير';
  return (
    <section className="lamsa-hero" aria-label={title}>
      <div className="container lamsa-hero__grid">
        <div className="lamsa-hero__copy">
          {data.subtitle && <p className="lamsa-hero__kicker">{data.subtitle}</p>}
          <h1 className="lamsa-hero__title">{title}</h1>
          {data.description && <p className="lamsa-hero__desc">{data.description}</p>}
          <div className="lamsa-hero__actions">
            {data.button_text?.trim() && (
              <Link to={data.button_url || '#'} className="lamsa-btn lamsa-btn--rose">
                {data.button_text}
              </Link>
            )}
            {data.second_button_text?.trim() && (
              <Link to={data.second_button_url || '#'} className="lamsa-btn lamsa-btn--soft">
                {data.second_button_text}
              </Link>
            )}
          </div>
        </div>
        <div className="lamsa-collage" aria-hidden="true">
          {TILES.map((t, i) => (
            <div key={t.k} className={`lamsa-tile lamsa-tile--${i + 1}`}>
              <span className="ic">{ACC_ICONS[t.k]}</span>
              <b>
                <span className="ar">{t.ar}</span>
                <span className="en">{t.en}</span>
              </b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
