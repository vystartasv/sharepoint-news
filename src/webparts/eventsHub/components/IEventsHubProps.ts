import { SPHttpClient } from '@microsoft/sp-http';
import { EventView } from '../../../common/IEventItem';

export interface IEventsHubProps {
  heading: string;
  view: EventView;
  maxItems: number;
  listTitle: string;
  category: string;
  accent: string;
  showDescription: boolean;
  spHttpClient: SPHttpClient | undefined;
  siteUrl: string;
  isLocal: boolean;
  isDarkTheme: boolean;
}
