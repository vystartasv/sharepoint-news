import { SPHttpClient } from '@microsoft/sp-http';
import { NewsSource, NewsView } from '../../../common/INewsItem';

export interface INewsHubProps {
  heading: string;
  source: NewsSource;
  view: NewsView;
  maxItems: number;
  category: string;
  featuredOnly: boolean;
  listTitle: string;
  accent: string;
  showExcerpt: boolean;
  showAuthor: boolean;
  showCategoryChips: boolean;
  autoplay: boolean;
  spHttpClient: SPHttpClient | undefined;
  siteUrl: string;
  isLocal: boolean;
  isDarkTheme: boolean;
}
