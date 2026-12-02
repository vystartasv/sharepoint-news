import * as React from 'react';
import { IEventItem } from '../../../common/IEventItem';
import { EventService } from '../../../common/EventService';
import styles from './EventsHub.module.scss';
import { IEventsHubProps } from './IEventsHubProps';
import { AgendaView, CardsView, CompactView, CountdownView } from './EventViews';

const EventsHub: React.FC<IEventsHubProps> = (props) => {
  const [items, setItems] = React.useState<IEventItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    let cancelled = false;
    setLoading(true); setError('');
    new EventService(props.spHttpClient, props.siteUrl, props.isLocal)
      .getEvents(props.listTitle, props.maxItems, props.category)
      .then(r => { if (!cancelled) { setItems(r); setLoading(false); } })
      .catch((e: Error) => { if (!cancelled) { setError(e.message || 'Could not load events.'); setLoading(false); } });
    return () => { cancelled = true; };
  }, [props.listTitle, props.maxItems, props.category, props.isLocal]);

  return (
    <section className={`${styles.eventsHub} ${props.isDarkTheme ? styles.dark : ''}`} style={{ ['--ev-accent' as string]: props.accent }} aria-label={props.heading}>
      <header className={styles.header}><h2 className={styles.heading}>{props.heading}</h2></header>
      {loading ? <div className={styles.skeleton} aria-busy="true" aria-label="Loading events"><span /><span /><span /></div>
        : error ? <div className={styles.state} role="alert"><strong>Events are unavailable right now.</strong><span>{error}</span></div>
        : items.length === 0 ? <div className={styles.state}><strong>No upcoming events.</strong><span>Add an event to your Events list and it will appear here.</span></div>
        : props.view === 'agenda' ? <AgendaView items={items} showDescription={props.showDescription} />
        : props.view === 'cards' ? <CardsView items={items} showDescription={props.showDescription} />
        : props.view === 'compact' ? <CompactView items={items} showDescription={props.showDescription} />
        : <CountdownView items={items} showDescription={props.showDescription} />}
    </section>
  );
};

export default EventsHub;
