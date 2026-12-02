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

import EventsHub from './components/EventsHub';
import { IEventsHubProps } from './components/IEventsHubProps';
import { EventView } from '../../common/IEventItem';

export interface IEventsHubWebPartProps {
  heading: string;
  view: EventView;
  maxItems: number;
  listTitle: string;
  category: string;
  accent: string;
  showDescription: boolean;
}

export default class EventsHubWebPart extends BaseClientSideWebPart<IEventsHubWebPartProps> {
  private _isDarkTheme: boolean = false;
  private _root: Root | undefined;

  public render(): void {
    const element: React.ReactElement<IEventsHubProps> = React.createElement(EventsHub, {
      heading: this.properties.heading || 'Upcoming events',
      view: this.properties.view || 'countdown',
      maxItems: this.properties.maxItems || 6,
      listTitle: this.properties.listTitle || 'Events',
      category: this.properties.category || '',
      accent: this.properties.accent || '#0d9488',
      showDescription: this.properties.showDescription !== false,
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
        header: { description: 'Show upcoming events from a SharePoint Events list — with a live countdown to the next one.' },
        groups: [
          {
            groupName: 'Content',
            groupFields: [
              PropertyPaneTextField('heading', { label: 'Heading' }),
              PropertyPaneTextField('listTitle', { label: 'Events list title', description: 'Default: Events' }),
              PropertyPaneTextField('category', { label: 'Only this category (optional)' }),
              PropertyPaneSlider('maxItems', { label: 'Maximum events', min: 1, max: 24, step: 1 })
            ]
          },
          {
            groupName: 'Layout & style',
            groupFields: [
              PropertyPaneDropdown('view', {
                label: 'View',
                options: [
                  { key: 'countdown', text: 'Countdown hero' },
                  { key: 'agenda', text: 'Agenda (grouped by day)' },
                  { key: 'cards', text: 'Cards' },
                  { key: 'compact', text: 'Compact list' }
                ]
              }),
              PropertyPaneChoiceGroup('accent', {
                label: 'Accent colour',
                options: [
                  { key: '#0d9488', text: 'Teal' },
                  { key: '#0f6cbd', text: 'Blue' },
                  { key: '#7c3aed', text: 'Violet' },
                  { key: '#c2410c', text: 'Ember' },
                  { key: '#15803d', text: 'Green' }
                ]
              }),
              PropertyPaneToggle('showDescription', { label: 'Show description' })
            ]
          }
        ]
      }]
    };
  }
}
