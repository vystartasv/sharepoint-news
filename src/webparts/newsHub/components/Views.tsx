import * as React from 'react';
import { INewsItem } from '../../../common/INewsItem';
import styles from './NewsHub.module.scss';

export interface IViewProps {
  items: INewsItem[];
  showExcerpt: boolean;
  showAuthor: boolean;
  autoplay: boolean;
}

function fmtDate(d: Date): string {
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

function newestFirst(items: INewsItem[]): INewsItem[] {
  return items.slice().sort((a, b) => b.published.getTime() - a.published.getTime());
}

function initials(name: string): string {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase() || '•';
}

export const Meta: React.FC<{ item: INewsItem; showAuthor: boolean }> = ({ item, showAuthor }) => (
  <span className={styles.meta}>
    {showAuthor && item.author ? <><span className={styles.avatar} aria-hidden="true">{initials(item.author)}</span>{item.author} · </> : undefined}
    {fmtDate(item.published)} · {item.readingMinutes} min read
  </span>
);

const Chip: React.FC<{ label: string }> = ({ label }) => <span className={styles.chip}>{label}</span>;

export const HeroView: React.FC<IViewProps> = ({ items, showExcerpt, showAuthor }) => {
  if (items.length === 0) { return null; }
  const [lead, ...rest] = items;
  return (
    <div className={styles.hero}>
      <a className={styles.heroLead} href={lead.url} aria-label={lead.title}>
        <img src={lead.imageUrl} alt="" loading="lazy" />
        <span className={styles.heroOverlay}>
          <Chip label={lead.category} />
          <span className={styles.heroTitle}>{lead.title}</span>
          {showExcerpt && lead.excerpt ? <span className={styles.heroExcerpt}>{lead.excerpt}</span> : undefined}
          <Meta item={lead} showAuthor={showAuthor} />
        </span>
      </a>
      <div className={styles.heroSide}>
        {rest.slice(0, 3).map(item => (
          <a key={item.id} className={styles.sideCard} href={item.url}>
            <img src={item.imageUrl} alt="" loading="lazy" />
            <span><Chip label={item.category} /><span className={styles.sideTitle}>{item.title}</span><Meta item={item} showAuthor={showAuthor} /></span>
          </a>
        ))}
      </div>
    </div>
  );
};

export const NewsCard: React.FC<IViewProps & { item: INewsItem }> = ({ item, showExcerpt, showAuthor }) => (
  <a className={styles.card} href={item.url}>
    <span className={styles.cardImage}><img src={item.imageUrl} alt="" loading="lazy" />{item.featured ? <span className={styles.featuredTag}>Featured</span> : undefined}</span>
    <span className={styles.cardBody}><Chip label={item.category} /><span className={styles.cardTitle}>{item.title}</span>
      {showExcerpt && item.excerpt ? <span className={styles.excerpt}>{item.excerpt}</span> : undefined}<Meta item={item} showAuthor={showAuthor} /></span>
  </a>
);

export const MagazineView: React.FC<IViewProps> = (props) => {
  const { items, showExcerpt, showAuthor } = props;
  if (items.length === 0) { return null; }
  const [lead, ...rest] = items;
  return (
    <div className={styles.magazine}>
      <a className={styles.magazineLead} href={lead.url}>
        <img src={lead.imageUrl} alt="" loading="lazy" />
        <span className={styles.magazineBody}><Chip label={lead.category} /><span className={styles.cardTitle}>{lead.title}</span>
          {showExcerpt ? <span className={styles.excerpt}>{lead.excerpt}</span> : undefined}<Meta item={lead} showAuthor={showAuthor} /></span>
      </a>
      {rest.map(item => <NewsCard key={item.id} {...props} item={item} />)}
    </div>
  );
};

export const GridView: React.FC<IViewProps> = (props) => (
  <div className={styles.grid}>{props.items.map(item => <NewsCard key={item.id} {...props} item={item} />)}</div>
);

export const CarouselView: React.FC<IViewProps> = ({ items, showExcerpt, showAuthor, autoplay }) => {
  const [index, setIndex] = React.useState(0);
  React.useEffect(() => {
    if (!autoplay || items.length < 2) { return undefined; }
    const t = window.setInterval(() => setIndex(i => (i + 1) % items.length), 6000);
    return () => window.clearInterval(t);
  }, [autoplay, items.length]);
  if (items.length === 0) { return null; }
  const safe = Math.min(index, items.length - 1);
  const item = items[safe];
  return (
    <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label="News carousel">
      <a className={styles.heroLead} href={item.url} aria-label={item.title}>
        <img src={item.imageUrl} alt="" />
        <span className={styles.heroOverlay}><Chip label={item.category} /><span className={styles.heroTitle}>{item.title}</span>
          {showExcerpt && item.excerpt ? <span className={styles.heroExcerpt}>{item.excerpt}</span> : undefined}<Meta item={item} showAuthor={showAuthor} /></span>
      </a>
      <div className={styles.carouselNav}>
        <button type="button" aria-label="Previous story" onClick={() => setIndex((safe - 1 + items.length) % items.length)}>‹</button>
        <span aria-live="polite">{safe + 1} / {items.length}</span>
        <button type="button" aria-label="Next story" onClick={() => setIndex((safe + 1) % items.length)}>›</button>
      </div>
    </div>
  );
};

export const ListView: React.FC<IViewProps> = ({ items, showExcerpt, showAuthor }) => (
  <div className={styles.list}>
    {items.map(item => (
      <a key={item.id} className={styles.listRow} href={item.url}>
        <img src={item.imageUrl} alt="" loading="lazy" />
        <span className={styles.listBody}><Chip label={item.category} /><span className={styles.cardTitle}>{item.title}</span>
          {showExcerpt && item.excerpt ? <span className={styles.excerpt}>{item.excerpt}</span> : undefined}<Meta item={item} showAuthor={showAuthor} /></span>
      </a>
    ))}
  </div>
);

export const CompactView: React.FC<IViewProps> = ({ items, showAuthor }) => (
  <ul className={styles.compact}>
    {newestFirst(items).map(item => (
      <li key={item.id}><a href={item.url}><span className={styles.compactDate}>{fmtDate(item.published)}</span>
        <span className={styles.compactTitle}>{item.title}</span>{showAuthor && item.author ? <span className={styles.meta}>{item.author}</span> : undefined}</a></li>
    ))}
  </ul>
);

export const TimelineView: React.FC<IViewProps> = ({ items, showExcerpt, showAuthor }) => (
  <ol className={styles.timeline}>
    {newestFirst(items).map(item => (
      <li key={item.id} className={styles.timelineItem}>
        <span className={styles.timelineDate}>{fmtDate(item.published)}</span>
        <a className={styles.listRow} href={item.url}>
          <img src={item.imageUrl} alt="" loading="lazy" />
          <span className={styles.listBody}><Chip label={item.category} /><span className={styles.cardTitle}>{item.title}</span>
            {showExcerpt && item.excerpt ? <span className={styles.excerpt}>{item.excerpt}</span> : undefined}<Meta item={item} showAuthor={showAuthor} /></span>
        </a>
      </li>
    ))}
  </ol>
);
