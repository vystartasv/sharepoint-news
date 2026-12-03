import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { IEventItem } from './IEventItem';

import townhallImage from './eventImages/townhall.jpg';
import wellbeingImage from './eventImages/wellbeing.jpg';
import hackathonImage from './eventImages/hackathon.jpg';
import onboardingImage from './eventImages/onboarding.jpg';
import showcaseImage from './eventImages/showcase.jpg';
import socialImage from './eventImages/social.jpg';

const mockEventImages: Record<string, string> = {
  'event-townhall': townhallImage,
  'event-yoga': wellbeingImage,
  'event-hack': hackathonImage,
  'event-onboard': onboardingImage,
  'event-demo': showcaseImage,
  'event-social': socialImage
};
const img = (seed: string): string => mockEventImages[seed] || showcaseImage;
// ponytail: cycle bundled fallbacks for SharePoint numeric IDs; repeats after six images.
const listEventImages = [townhallImage, wellbeingImage, hackathonImage, onboardingImage, showcaseImage, socialImage];
const listItemImage = (id: number): string => listEventImages[(Math.max(1, id) - 1) % listEventImages.length] || showcaseImage;
const inDays = (d: number, h: number): Date => { const t = new Date(); t.setDate(t.getDate() + d); t.setHours(h, 0, 0, 0); return t; };

export const MOCK_EVENTS: IEventItem[] = [
  { id: 1, title: 'All-hands town hall: Q1 results & roadmap', description: 'Leadership shares quarterly results, product roadmap highlights and answers your questions live.', location: 'Main auditorium + Teams', category: 'Company', start: inDays(2, 10), end: inDays(2, 11), allDay: false, url: '#', imageUrl: img('event-townhall') },
  { id: 2, title: 'Wellbeing week: yoga & mindfulness sessions', description: 'Daily lunchtime sessions all week. Mats provided, all levels welcome — book your spot early.', location: 'Wellbeing studio', category: 'Wellbeing', start: inDays(4, 12), end: inDays(4, 13), allDay: false, url: '#', imageUrl: img('event-yoga') },
  { id: 3, title: 'Hackathon: build with AI in a day', description: 'Form a team, prototype something useful, demo at 16:00. Prizes for most useful, most creative and best demo.', location: 'Innovation lab', category: 'Engineering', start: inDays(7, 9), end: inDays(7, 17), allDay: false, url: '#', imageUrl: img('event-hack') },
  { id: 4, title: 'New starter onboarding day', description: 'Welcome session for December starters: IT setup, buddy introductions and office tour.', location: 'Reception, floor 2', category: 'People', start: inDays(9, 9), end: inDays(9, 15), allDay: false, url: '#', imageUrl: img('event-onboard') },
  { id: 5, title: 'Customer showcase & demo day', description: 'See how three enterprise customers use the platform, with live demos and Q&A panels.', location: 'Teams live event', category: 'Customers', start: inDays(13, 14), end: inDays(13, 16), allDay: false, url: '#', imageUrl: img('event-demo') },
  { id: 6, title: 'Winter social: food, music & awards', description: 'End-of-year celebration with the annual team awards. Plus-ones welcome, dress festive.', location: 'Rooftop terrace', category: 'Social', start: inDays(18, 17), end: inDays(18, 21), allDay: false, url: '#', imageUrl: img('event-social') }
];

function stripHtml(html: string): string {
  if (!html) { return ''; }
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}

interface IRawEvent {
  Id: number;
  Title?: string;
  Description?: string;
  Location?: string;
  Category?: string;
  EventDate?: string;
  EndDate?: string;
  fAllDayEvent?: boolean;
  FileRef?: string;
}

export class EventService {
  constructor(private _http: SPHttpClient | undefined, private _siteUrl: string, private _isLocal: boolean) {}

  public async getEvents(listTitle: string, maxItems: number, category: string): Promise<IEventItem[]> {
    let items: IEventItem[];
    if (this._isLocal || !this._http) {
      items = MOCK_EVENTS.slice();
    } else {
      const title = (listTitle || 'Events').replace(/'/g, "''");
      const now = new Date().toISOString();
      const url = `${this._siteUrl}/_api/web/lists/getbytitle('${title}')/items` +
        `?$select=Id,Title,Description,Location,Category,EventDate,EndDate,fAllDayEvent,FileRef` +
        `&$filter=EventDate ge datetime'${now}'&$orderby=EventDate asc&$top=${Math.max(maxItems * 2, 30)}`;
      const res: SPHttpClientResponse = await this._http.get(url, SPHttpClient.configurations.v1);
      if (!res.ok) { throw new Error(`Events list query failed (${res.status}). Create an Events list or check the list title.`); }
      const json = await res.json();
      items = ((json.value || []) as IRawEvent[]).map(r => ({
        id: r.Id,
        title: r.Title || 'Untitled event',
        description: stripHtml(r.Description || ''),
        location: r.Location || '',
        category: r.Category || 'Event',
        start: new Date(r.EventDate || Date.now()),
        end: new Date(r.EndDate || r.EventDate || Date.now()),
        allDay: !!r.fAllDayEvent,
        url: r.FileRef || '#',
        imageUrl: listItemImage(r.Id)
      }));
    }
    if (category && category.trim()) {
      const wanted = category.trim().toLowerCase();
      items = items.filter(i => i.category.toLowerCase() === wanted);
    }
    items.sort((a, b) => a.start.getTime() - b.start.getTime());
    return items.filter(i => i.end.getTime() >= Date.now() - 86400000).slice(0, Math.max(1, maxItems));
  }
}
