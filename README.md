<img src="assets/icon.svg" width="64" height="64" alt="SharePoint News icon">

# SharePoint News — News Hub + Events Hub + News Ticker

A polished, open-source alternative to the out-of-the-box SharePoint news experience. Built on **SPFx 1.24** (React 18.3.1, Node 22/24/26 — see the [SPFx 1.24 release notes](https://learn.microsoft.com/sharepoint/dev/spfx/release-1.24.0)).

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

## Screenshot

![News Hub Hero view](docs/screenshots/news-hero.png)

2× capture from the published SharePoint test page, framed to the web part; the page title and account bylines are omitted.

### Four event views

**Countdown hero** (next event with a live countdown) · **Agenda** (grouped by day) · **Cards** · **Compact list**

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
