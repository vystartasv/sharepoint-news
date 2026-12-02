import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Environment, EnvironmentType, Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneDropdown,
  PropertyPaneSlider,
  PropertyPaneToggle,
  PropertyPaneChoiceGroup
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';

import NewsHub from './components/NewsHub';
import { INewsHubProps } from './components/INewsHubProps';
import { NewsSource, NewsView } from '../../common/INewsItem';

export interface INewsHubWebPartProps {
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
}

export default class NewsHubWebPart extends BaseClientSideWebPart<INewsHubWebPartProps> {
  private _isDarkTheme: boolean = false;
  private _root: Root | undefined;

  public render(): void {
    const element: React.ReactElement<INewsHubProps> = React.createElement(NewsHub, {
      heading: this.properties.heading || 'Latest news',
      source: this.properties.source || 'pages',
      view: this.properties.view || 'hero',
      maxItems: this.properties.maxItems || 6,
      category: this.properties.category || '',
      featuredOnly: !!this.properties.featuredOnly,
      listTitle: this.properties.listTitle || 'News',
      accent: this.properties.accent || '#0f6cbd',
      showExcerpt: this.properties.showExcerpt !== false,
      showAuthor: this.properties.showAuthor !== false,
      showCategoryChips: this.properties.showCategoryChips !== false,
      autoplay: this.properties.autoplay !== false,
      spHttpClient: this.context.spHttpClient,
      siteUrl: this.context.pageContext.web.absoluteUrl,
      isLocal: Environment.type === EnvironmentType.Local,
      isDarkTheme: this._isDarkTheme
    });
    if (!this._root) { this._root = createRoot(this.domElement); }
    this._root.render(element);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (!currentTheme) { return; }
    this._isDarkTheme = !!currentTheme.isInverted;
  }

  protected onDispose(): void {
    this._root?.unmount();
    this._root = undefined;
  }

  protected get dataVersion(): Version { return Version.parse('1.0'); }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [{
        header: { description: 'Show beautiful news from Site Pages or a News list. Switch views, filter by category, and match your brand.' },
        groups: [
          {
            groupName: 'Content',
            groupFields: [
              PropertyPaneTextField('heading', { label: 'Heading' }),
              PropertyPaneDropdown('source', {
                label: 'News source',
                options: [
                  { key: 'pages', text: 'News posts (Site Pages)' },
                  { key: 'list', text: 'News list (provisioned)' }
                ]
              }),
              PropertyPaneTextField('listTitle', { label: 'List title (list source)', description: 'Default: News' }),
              PropertyPaneTextField('category', { label: 'Only this category (optional)', description: 'Exact category name, e.g. Company. List source only.' }),
              PropertyPaneToggle('featuredOnly', { label: 'Featured stories only' }),
              PropertyPaneSlider('maxItems', { label: 'Maximum stories', min: 1, max: 24, step: 1 })
            ]
          },
          {
            groupName: 'Layout & style',
            groupFields: [
              PropertyPaneDropdown('view', {
                label: 'View',
                options: [
                  { key: 'hero', text: 'Hero spotlight' },
                  { key: 'magazine', text: 'Magazine' },
                  { key: 'grid', text: 'Card grid' },
                  { key: 'carousel', text: 'Carousel' },
                  { key: 'list', text: 'List' },
                  { key: 'compact', text: 'Compact headlines' },
                  { key: 'timeline', text: 'Timeline' }
                ]
              }),
              PropertyPaneChoiceGroup('accent', {
                label: 'Accent colour',
                options: [
                  { key: '#0f6cbd', text: 'Blue' },
                  { key: '#0d9488', text: 'Teal' },
                  { key: '#7c3aed', text: 'Violet' },
                  { key: '#c2410c', text: 'Ember' },
                  { key: '#15803d', text: 'Green' }
                ]
              }),
              PropertyPaneToggle('showExcerpt', { label: 'Show excerpt' }),
              PropertyPaneToggle('showAuthor', { label: 'Show author & read time' }),
              PropertyPaneToggle('showCategoryChips', { label: 'Show category filter chips' }),
              PropertyPaneToggle('autoplay', { label: 'Auto-play carousel' })
            ]
          }
        ]
      }]
    };
  }
}
