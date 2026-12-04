<img src="assets/icon.svg" width="64" height="64" alt="SharePoint News icon">

# SharePoint News

Give SharePoint news and events a clearer, more engaging home. **SharePoint News** is an open-source SPFx package with three focused parts: a seven-view News Hub, a four-view Events Hub, and a site-wide News Ticker. Built on **SPFx 1.24** (React 18.3.1, Node 22/24/26 — see the [SPFx 1.24 release notes](https://learn.microsoft.com/sharepoint/dev/spfx/release-1.24.0)).

![Views](https://img.shields.io/badge/views-7-brightgreen) ![SPFx](https://img.shields.io/badge/SPFx-1.24-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## What's inside

| Component | What it does |
| --- | --- |
| **News Hub** web part | News from Site Pages or a SharePoint list, in 7 switchable views |
| **Events Hub** web part | Upcoming events from a SharePoint Calendar list, in 4 views |
| **News Ticker** extension | Rotating headlines in the top placeholder of every page |

### Seven views

**Hero spotlight** (lead story + side rail) · **Magazine** (oversized lead + cards) · **Card grid** · **Carousel** (auto-play, keyboard-friendly controls) · **List** · **Compact headlines** · **Timeline**

Every view shares: category chips with live filtering, author initials avatars, read-time estimates, featured badges, skeleton loading, graceful empty/error states, dark-theme support, responsive layout, `prefers-reduced-motion` support, and ARIA-labelled regions and controls.

## News Hub showcase

![News Hub Hero view with a product roadmap lead story, three supporting updates, category filters, and editorial photography](docs/screenshots/news-hero.png)

Current local component capture of the Hero view, using fictional demo stories and licensed stock photos. It renders in sample-data mode and does not connect to SharePoint. Photo sources and licenses are listed in [ASSET_CREDITS.md](docs/ASSET_CREDITS.md). Captured **3 December 2026**.

The fictional lead story and its image now describe the same product-planning moment. Switch to Magazine, Card grid, Carousel, List, Compact headlines, or Timeline to fit the page and its audience.

### More News Hub views

These six local component captures render the current source with fictional stories and licensed stock photography. They use local sample data and do not connect to SharePoint. Photography credits and source licenses are listed in [ASSET_CREDITS.md](docs/ASSET_CREDITS.md). Captured **3 December 2026**.

<table>
  <tr>
    <td><img src="docs/screenshots/news-local-grid.png" alt="News Hub card grid with six stories, photography, and category labels" width="100%"><br><strong>Card grid</strong> — scan several stories at the same weight.</td>
    <td><img src="docs/screenshots/news-local-carousel.png" alt="News Hub carousel with a featured story and previous and next controls" width="100%"><br><strong>Carousel</strong> — focus on one story with working navigation controls.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/news-local-list.png" alt="News Hub list view with six stories, excerpts, and dates" width="100%"><br><strong>List</strong> — read more context in a compact vertical layout.</td>
    <td><img src="docs/screenshots/news-local-magazine.png" alt="News Hub magazine layout with a large lead story and supporting story cards" width="100%"><br><strong>Magazine</strong> — give the lead story more room.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/news-local-compact.png" alt="News Hub compact headlines with category labels and publication dates" width="100%"><br><strong>Compact headlines</strong> — fit more updates into a narrow section.</td>
    <td><img src="docs/screenshots/news-local-timeline.png" alt="News Hub timeline with stories arranged by publication date" width="100%"><br><strong>Timeline</strong> — follow updates in publication order.</td>
  </tr>
</table>

The complete set of seven views is selectable in the web part settings. Magazine and Timeline captures use four stories to keep their full layouts in frame.

## Events Hub

Put the next event first, then keep the upcoming schedule close at hand. The **Countdown** view pairs a featured event with a live countdown and a short list of what follows; **Agenda**, **Cards**, and **Compact list** offer alternate ways to scan the same Events calendar.

The Events Hub reads standard SharePoint Events list fields. It was verified on a published SharePoint page against a standard Events list. The screenshots below are local component captures using fictional events and licensed stock photography; they do not connect to SharePoint. Photography credits and source licenses are listed in [ASSET_CREDITS.md](docs/ASSET_CREDITS.md). Captured **3 December 2026**.

<table>
  <tr>
    <td><img src="docs/screenshots/events-countdown.png" alt="Events Hub countdown view with a featured town hall and three upcoming events" width="100%"><br><strong>Countdown</strong> — spotlight the next event and keep three more in view.</td>
    <td><img src="docs/screenshots/events-agenda.png" alt="Events Hub agenda view grouping four upcoming events by day" width="100%"><br><strong>Agenda</strong> — scan the schedule by day, time, and category.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/events-cards.png" alt="Events Hub card view with four event photos, dates, categories, and descriptions" width="100%"><br><strong>Cards</strong> — browse events with a photo and useful details.</td>
    <td><img src="docs/screenshots/events-compact.png" alt="Events Hub compact list with four event dates, titles, and locations" width="100%"><br><strong>Compact list</strong> — fit the upcoming schedule into a smaller space.</td>
  </tr>
</table>

## Where news comes from — you choose

| Source | Best for | Setup |
| --- | --- | --- |
| **News posts (Site Pages)** — default | Zero-setup. Uses the news posts you already publish (`PromotedState = 2` in the Site Pages library) | None. Add the web part and go |
| **News list** | Curated/editorial news with categories, featured flags and publish dates | Run a provisioning script (below), or deploy the included `News Article` content type (`0x0100A5BFC97D945E4B54BA5091BD3399E2`) |
| **Events Calendar** | Upcoming events with date, time, location and category | Use an existing SharePoint Events list or create one with the command below. The web part reads `EventDate`, `EndDate`, `Location`, `Category`, `Description` and `fAllDayEvent`; no custom content type is required. |

No custom content type is needed for the default News source or the Events Calendar. The pack improves the presentation of SharePoint content that teams already manage, and adds no mandatory schema.

## Quick start

```bash
npm install
npx heft start        # local workbench — rich sample stories, no tenant needed
```

Try every view in the property pane: **Content** (source, category filter, featured only, story count) and **Layout & style** (view, accent colour, excerpts, author line, category chips, carousel auto-play).

## Deploy

```bash
npm run package       # → sharepoint/solution/sharepoint-news.sppkg
```

Upload the `.sppkg` to your tenant or site app catalog, then add **News Hub** or **Events Hub** to a page. The solution is tenant-wide deployable (`skipFeatureDeployment`).

## Releases

Download the production `.sppkg` from [GitHub Releases](https://github.com/vystartasv/sharepoint-news/releases/latest). Releases are created when a `v*` tag is pushed; maintainers can also run the **Release** workflow for an existing tag. To build the release package locally, run `npm ci` followed by `npm run release`.

## Provision the News list + ticker (optional)

Uses [CLI for Microsoft 365](https://pnp.github.io/cli-microsoft365/) (`m365`, the successor of the SPFx/Office 365 CLI):

```bash
npm i -g @pnp/cli-microsoft365
./scripts/provision.sh  https://contoso.sharepoint.com/sites/intranet
# Windows:  ./scripts/provision.ps1 -Site https://contoso.sharepoint.com/sites/intranet
```

This creates the **News** list with `NewsExcerpt`, `NewsCategory`, `NewsFeatured`, `NewsPublishDate` and `NewsImage` fields, and registers the **News Ticker** application customizer on the site. The declarative equivalent ships in [`sharepoint/assets/elements.xml`](sharepoint/assets/elements.xml) (fields + `News Article` content type + ticker custom action) for feature-based deployment.

Create the standard Events list with [CLI for Microsoft 365](https://pnp.github.io/cli-microsoft365/cmd/spo/list/list-add/) (skip this if the site already has one):

```bash
m365 spo list add --webUrl https://contoso.sharepoint.com/sites/intranet --title Events --baseTemplate Events
```

The Events Hub defaults to the list title `Events`; change it in the web part if your list uses another title.

## Project structure

```text
src/common/        INewsItem model · NewsService (REST + filters) · sample data
src/webparts/      News Hub (7 views) and Events Hub (4 views)
src/extensions/    News Ticker application customizer (top placeholder)
sharepoint/        elements.xml — fields, News Article content type, ticker action
scripts/           provision.sh / provision.ps1 (CLI for Microsoft 365)
config/            SPFx build + package-solution config
```

## Accessibility & polish notes

Semantic headings and labelled regions, focusable carousel controls with `aria-live` position, lazy-loaded images, hover elevation without layout shift, and motion that respects OS settings. Section-theme (dark) variants are supported via `supportsThemeVariants`.

## Contributing

Issues and PRs welcome. Please run `npm run package` before submitting. Keep News Hub views consistent with the shared [`IViewProps`](src/webparts/newsHub/components/Views.tsx) contract.

## One-shot model evaluation

This repository is also a practical model-family capability test. A **one-shot web part** is a complete feature generated from one scoped product prompt, then built and exercised in SharePoint. The one-shot result is the baseline; review, fixes, packaging and tenant checks are recorded separately so they do not get mistaken for the initial generation.

The News Hub and Events Hub were generated with **Muse**. Muse handled the feature implementation and SPFx packaging; subsequent build and tenant checks provide evidence that the generated code works in the target environment. The repo records the finished artifacts, not a claim that no human review or iteration was needed.

## License

[MIT](LICENSE)
