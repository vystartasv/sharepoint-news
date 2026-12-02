import { Log } from '@microsoft/sp-core-library';
import {
  BaseApplicationCustomizer,
  PlaceholderContent,
  PlaceholderName
} from '@microsoft/sp-application-base';
import { Environment, EnvironmentType } from '@microsoft/sp-core-library';

import * as strings from 'NewsTickerApplicationCustomizerStrings';
import styles from './NewsTickerApplicationCustomizer.module.scss';
import { NewsService } from '../../common/NewsService';
import { INewsItem } from '../../common/INewsItem';

export interface INewsTickerApplicationCustomizerProperties {
  label: string;
  maxItems: number;
  rotateSeconds: number;
}

const LOG_SOURCE: string = 'NewsTickerApplicationCustomizer';

export default class NewsTickerApplicationCustomizer extends BaseApplicationCustomizer<INewsTickerApplicationCustomizerProperties> {
  private _topPlaceholder: PlaceholderContent | undefined;
  private _items: INewsItem[] = [];
  private _index: number = 0;
  private _timer: number | undefined;

  public async onInit(): Promise<void> {
    Log.info(LOG_SOURCE, `Initialized ${strings.Title}`);
    this.context.placeholderProvider.changedEvent.add(this, this._renderPlaceHolders);
    const service = new NewsService(
      this.context.spHttpClient,
      this.context.pageContext.web.absoluteUrl,
      Environment.type === EnvironmentType.Local
    );
    try {
      this._items = await service.getNews({ source: 'pages', maxItems: this.properties.maxItems || 5, category: '', featuredOnly: false, listTitle: 'News' });
    } catch {
      this._items = [];
    }
    this._renderPlaceHolders();
    const seconds = Math.max(4, this.properties.rotateSeconds || 7);
    if (this._items.length > 1) {
      this._timer = window.setInterval(() => {
        this._index = (this._index + 1) % this._items.length;
        this._renderHeadline();
      }, seconds * 1000);
    }
  }

  private _renderHeadline(): void {
    if (!this._topPlaceholder || this._items.length === 0) { return; }
    const item = this._items[Math.min(this._index, this._items.length - 1)];
    const label = this.properties.label || 'Latest';
    this._topPlaceholder.domElement.innerHTML =
      `<div class="${styles.ticker}"><span class="${styles.label}">${this._escape(label)}</span>` +
      `<a class="${styles.headline}" href="${this._escape(item.url)}">${this._escape(item.title)}</a>` +
      `<span class="${styles.nav}"><button type="button" data-dir="-1" aria-label="Previous headline">‹</button><button type="button" data-dir="1" aria-label="Next headline">›</button></span></div>`;
    this._topPlaceholder.domElement.querySelectorAll('button[data-dir]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dir = Number((btn as HTMLElement).dataset.dir || '1');
        this._index = (this._index + dir + this._items.length) % this._items.length;
        this._renderHeadline();
      });
    });
  }

  private _escape(value: string): string {
    const div = document.createElement('div');
    div.textContent = value || '';
    return div.innerHTML.replace(/"/g, '&quot;');
  }

  private _renderPlaceHolders(): void {
    if (!this._topPlaceholder) {
      this._topPlaceholder = this.context.placeholderProvider.tryCreateContent(PlaceholderName.Top, { onDispose: this._onDispose });
    }
    this._renderHeadline();
  }

  private _onDispose(): void {
    if (this._timer) { window.clearInterval(this._timer); }
  }
}
