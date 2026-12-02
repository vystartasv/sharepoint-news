import * as React from 'react';
import { INewsItem } from '../../../common/INewsItem';
import { NewsService } from '../../../common/NewsService';
import styles from './NewsHub.module.scss';
import { INewsHubProps } from './INewsHubProps';
import { CarouselView, CompactView, GridView, HeroView, ListView, MagazineView, TimelineView, IViewProps } from './Views';

const NewsHub: React.FC<INewsHubProps> = (props) => {
  const [items, setItems] = React.useState<INewsItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string>('');
  const [activeCategory, setActiveCategory] = React.useState<string>('All');

  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    const service = new NewsService(props.spHttpClient, props.siteUrl, props.isLocal);
    service.getNews({ source: props.source, maxItems: props.maxItems, category: props.category, featuredOnly: props.featuredOnly, listTitle: props.listTitle })
      .then(result => { if (!cancelled) { setItems(result); setLoading(false); } })
      .catch((e: Error) => { if (!cancelled) { setError(e.message || 'Could not load news.'); setLoading(false); } });
    return () => { cancelled = true; };
  }, [props.source, props.maxItems, props.category, props.featuredOnly, props.listTitle, props.isLocal]);

  const categories = React.useMemo(() => ['All', ...Array.from(new Set(items.map(i => i.category)))], [items]);
  const visible = activeCategory === 'All' ? items : items.filter(i => i.category === activeCategory);
  const viewProps: IViewProps = { items: visible, showExcerpt: props.showExcerpt, showAuthor: props.showAuthor, autoplay: props.autoplay };

  const renderView = (): React.ReactNode => {
    switch (props.view) {
      case 'magazine': return <MagazineView {...viewProps} />;
      case 'grid': return <GridView {...viewProps} />;
      case 'carousel': return <CarouselView {...viewProps} />;
      case 'list': return <ListView {...viewProps} />;
      case 'compact': return <CompactView {...viewProps} />;
      case 'timeline': return <TimelineView {...viewProps} />;
      case 'hero': default: return <HeroView {...viewProps} />;
    }
  };

  return (
    <section className={`${styles.newsHub} ${props.isDarkTheme ? styles.dark : ''}`} style={{ ['--news-accent' as string]: props.accent }} aria-label={props.heading}>
      <header className={styles.header}>
        <h2 className={styles.heading}>{props.heading}</h2>
        {props.showCategoryChips && categories.length > 2 ? (
          <div className={styles.chips} role="tablist" aria-label="Filter by category">
            {categories.map(c => (
              <button key={c} type="button" role="tab" aria-selected={activeCategory === c} className={activeCategory === c ? styles.chipActive : styles.chipButton} onClick={() => setActiveCategory(c)}>{c}</button>
            ))}
          </div>
        ) : undefined}
      </header>
      {loading ? (
        <div className={styles.skeleton} aria-busy="true" aria-label="Loading news"><span /><span /><span /></div>
      ) : error ? (
        <div className={styles.state} role="alert"><strong>News is unavailable right now.</strong><span>{error}</span></div>
      ) : visible.length === 0 ? (
        <div className={styles.state}><strong>No stories found.</strong><span>Publish a news post, or adjust the filters in the property pane.</span></div>
      ) : renderView()}
    </section>
  );
};

export default NewsHub;
