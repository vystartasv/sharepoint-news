import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { INewsItem, NewsSource } from './INewsItem';
import { MOCK_NEWS } from './MockNews';
import fallbackImage from './newsImages/workplace.jpg';

export interface INewsQuery {
  source: NewsSource;
  maxItems: number;
  category: string;
  featuredOnly: boolean;
  listTitle: string;
}

const FALLBACK_IMAGE = fallbackImage;

function stripHtml(html: string): string {
  if (!html) { return ''; }
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}

function excerptFrom(text: string, fallback: string): string {
  const clean = stripHtml(text || '');
  if (clean.length > 20) { return clean.length > 220 ? clean.slice(0, 217) + '…' : clean; }
  return fallback || '';
}

function estimateReading(text: string): number {
  const words = stripHtml(text || '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

interface IRawItem {
  Id: number;
  Title?: string;
  Description?: string;
  FileRef?: string;
  FirstPublishedDate?: string;
  Created?: string;
  BannerImageUrl?: { Url?: string };
  CanvasContent1?: string;
  Author?: { Title?: string };
  NewsCategory?: string;
  NewsExcerpt?: string;
  NewsFeatured?: boolean;
  NewsPublishDate?: string;
  NewsImage?: { Url?: string };
}

function absolute(siteUrl: string, url: string): string {
  if (!url) { return url; }
  if (/^https?:\/\//i.test(url)) { return url; }
  try { return new URL(url, siteUrl).toString(); } catch { return url; }
}

export class NewsService {
  constructor(private _http: SPHttpClient | undefined, private _siteUrl: string, private _isLocal: boolean) {}

  public async getNews(query: INewsQuery): Promise<INewsItem[]> {
    if (this._isLocal || !this._http) {
      return this._filter(MOCK_NEWS, query);
    }
    const raw = query.source === 'list' ? await this._fetchList(query) : await this._fetchPages(query);
    return this._filter(raw, query);
  }

  private _filter(items: INewsItem[], query: INewsQuery): INewsItem[] {
    let result = items.slice();
    if (query.featuredOnly) { result = result.filter(i => i.featured); }
    if (query.category && query.category.trim().length > 0) {
      const wanted = query.category.trim().toLowerCase();
      result = result.filter(i => i.category.toLowerCase() === wanted);
    }
    result.sort((a, b) => {
      if (a.featured !== b.featured) { return a.featured ? -1 : 1; }
      return b.published.getTime() - a.published.getTime();
    });
    return result.slice(0, Math.max(1, query.maxItems));
  }

  private async _fetchPages(query: INewsQuery): Promise<INewsItem[]> {
    const top = Math.max(query.maxItems * 3, 30);
    const url = `${this._siteUrl}/_api/web/lists/getbytitle('Site Pages')/items` +
      `?$select=Id,Title,Description,FileRef,FirstPublishedDate,Created,BannerImageUrl,CanvasContent1,Author/Title` +
      `&$expand=Author&$filter=PromotedState eq 2&$orderby=FirstPublishedDate desc&$top=${top}`;
    const res: SPHttpClientResponse = await this._http!.get(url, SPHttpClient.configurations.v1);
    if (!res.ok) { throw new Error(`Site Pages query failed (${res.status})`); }
    const json = await res.json();
    return ((json.value || []) as IRawItem[]).map(r => ({
      id: r.Id,
      title: r.Title || 'Untitled',
      excerpt: excerptFrom(r.CanvasContent1 || '', r.Description || ''),
      url: absolute(this._siteUrl, r.FileRef || ''),
      imageUrl: absolute(this._siteUrl, (r.BannerImageUrl && r.BannerImageUrl.Url) || '') || FALLBACK_IMAGE,
      category: 'News',
      author: (r.Author && r.Author.Title) || '',
      published: new Date(r.FirstPublishedDate || r.Created || Date.now()),
      featured: false,
      readingMinutes: estimateReading(r.CanvasContent1 || '')
    }));
  }

  private async _fetchList(query: INewsQuery): Promise<INewsItem[]> {
    const title = (query.listTitle || 'News').replace(/'/g, "''");
    const top = Math.max(query.maxItems * 3, 30);
    const url = `${this._siteUrl}/_api/web/lists/getbytitle('${title}')/items` +
      `?$select=Id,Title,NewsExcerpt,NewsCategory,NewsFeatured,NewsPublishDate,Created,NewsImage,Author/Title,FileRef` +
      `&$expand=Author&$orderby=NewsPublishDate desc&$top=${top}`;
    const res: SPHttpClientResponse = await this._http!.get(url, SPHttpClient.configurations.v1);
    if (!res.ok) { throw new Error(`News list query failed (${res.status})`); }
    const json = await res.json();
    return ((json.value || []) as IRawItem[]).map(r => ({
      id: r.Id,
      title: r.Title || 'Untitled',
      excerpt: r.NewsExcerpt || '',
      url: absolute(this._siteUrl, r.FileRef || ''),
      imageUrl: absolute(this._siteUrl, (r.NewsImage && r.NewsImage.Url) || '') || FALLBACK_IMAGE,
      category: r.NewsCategory || 'News',
      author: (r.Author && r.Author.Title) || '',
      published: new Date(r.NewsPublishDate || r.Created || Date.now()),
      featured: !!r.NewsFeatured,
      readingMinutes: estimateReading(r.NewsExcerpt || '')
    }));
  }
}
