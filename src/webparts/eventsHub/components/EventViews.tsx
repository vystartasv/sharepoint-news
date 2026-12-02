import * as React from 'react';
import { IEventItem } from '../../../common/IEventItem';
import styles from './EventsHub.module.scss';

export interface IEventViewProps { items: IEventItem[]; showDescription: boolean; }

export function fmtDay(d: Date): string { return d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }); }
export function fmtTime(d: Date): string { return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }); }

export const DateBadge: React.FC<{ d: Date }> = ({ d }) => (
  <span className={styles.dateBadge}><span className={styles.dateDay}>{d.getDate()}</span><span className={styles.dateMonth}>{d.toLocaleDateString(undefined, { month: 'short' })}</span></span>
);

const Meta: React.FC<{ item: IEventItem }> = ({ item }) => (
  <span className={styles.meta}>{fmtDay(item.start)}{item.allDay ? ' · All day' : ` · ${fmtTime(item.start)}–${fmtTime(item.end)}`}{item.location ? ` · ${item.location}` : ''}</span>
);

export const CountdownView: React.FC<IEventViewProps> = ({ items, showDescription }) => {
  const [, setTick] = React.useState(0);
  React.useEffect(() => { const t = window.setInterval(() => setTick(x => x + 1), 1000); return () => window.clearInterval(t); }, []);
  if (items.length === 0) { return null; }
  const [next, ...rest] = items;
  const diff = Math.max(0, next.start.getTime() - Date.now());
  const dd = Math.floor(diff / 86400000), hh = Math.floor(diff / 3600000) % 24, mm = Math.floor(diff / 60000) % 60, ss = Math.floor(diff / 1000) % 60;
  const unit = (v: number, label: string): React.ReactNode => <span className={styles.countUnit}><span className={styles.countValue}>{(v < 10 ? '0' : '') + v}</span><span className={styles.countLabel}>{label}</span></span>;
  return (
    <div>
      <a className={styles.hero} href={next.url} aria-label={next.title}>
        <img src={next.imageUrl} alt="" />
        <span className={styles.heroOverlay}>
          <span className={styles.chip}>{next.category} · Next up</span>
          <span className={styles.heroTitle}>{next.title}</span>
          <span className={styles.heroMeta}>{fmtDay(next.start)} · {fmtTime(next.start)}{next.location ? ` · ${next.location}` : ''}</span>
          <span className={styles.countdown} role="timer" aria-label="Countdown to next event">{unit(dd, 'days')}{unit(hh, 'hrs')}{unit(mm, 'min')}{unit(ss, 'sec')}</span>
        </span>
      </a>
      <div className={styles.restRow}>{rest.slice(0, 3).map(item => (
        <a key={item.id} className={styles.miniCard} href={item.url}><DateBadge d={item.start} /><span><span className={styles.miniTitle}>{item.title}</span><Meta item={item} /></span></a>
      ))}</div>
    </div>
  );
};

export const AgendaView: React.FC<IEventViewProps> = ({ items, showDescription }) => {
  const groups = new Map<string, IEventItem[]>();
  items.forEach(i => { const k = fmtDay(i.start); const arr = groups.get(k) || []; arr.push(i); groups.set(k, arr); });
  return (
    <div className={styles.agenda}>
      {Array.from(groups.entries()).map(([day, dayItems]) => (
        <div key={day} className={styles.agendaDay}>
          <h3 className={styles.agendaHeading}>{day}</h3>
          {dayItems.map(item => (
            <a key={item.id} className={styles.agendaRow} href={item.url}>
              <span className={styles.agendaTime}>{item.allDay ? 'All day' : fmtTime(item.start)}</span>
              <span className={styles.agendaBody}><span className={styles.cardTitle}>{item.title}</span>
                {showDescription && item.description ? <span className={styles.excerpt}>{item.description}</span> : undefined}
                <Meta item={item} /></span>
              <span className={styles.chip}>{item.category}</span>
            </a>
          ))}
        </div>
      ))}
    </div>
  );
};

export const CardsView: React.FC<IEventViewProps> = ({ items, showDescription }) => (
  <div className={styles.grid}>
    {items.map(item => (
      <a key={item.id} className={styles.card} href={item.url}>
        <span className={styles.cardImage}><img src={item.imageUrl} alt="" loading="lazy" /><span className={styles.badgeWrap}><DateBadge d={item.start} /></span></span>
        <span className={styles.cardBody}><span className={styles.chip}>{item.category}</span><span className={styles.cardTitle}>{item.title}</span>
          {showDescription && item.description ? <span className={styles.excerpt}>{item.description}</span> : undefined}<Meta item={item} /></span>
      </a>
    ))}
  </div>
);

export const CompactView: React.FC<IEventViewProps> = ({ items }) => (
  <ul className={styles.compact}>
    {items.map(item => (
      <li key={item.id}><a href={item.url}><DateBadge d={item.start} /><span className={styles.compactTitle}>{item.title}</span><Meta item={item} /></a></li>
    ))}
  </ul>
);
