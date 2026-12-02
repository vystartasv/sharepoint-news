export interface IEventItem {
  id: number;
  title: string;
  description: string;
  location: string;
  category: string;
  start: Date;
  end: Date;
  allDay: boolean;
  url: string;
  imageUrl: string;
}

export type EventView = 'countdown' | 'agenda' | 'cards' | 'compact';
