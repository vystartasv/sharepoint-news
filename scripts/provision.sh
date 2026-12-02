#!/usr/bin/env bash
# Provision the optional News list + News Article content type + ticker on a site.
# Uses CLI for Microsoft 365 (https://pnp.github.io/cli-microsoft365/) — the successor of the SPFx/Office 365 CLI.
# Usage: ./scripts/provision.sh https://contoso.sharepoint.com/sites/intranet
set -euo pipefail
SITE="${1:?Usage: provision.sh <site-url>}"
command -v m365 >/dev/null || { echo "Install CLI for Microsoft 365: npm i -g @pnp/cli-microsoft365"; exit 1; }
m365 status >/dev/null 2>&1 || m365 login

echo "Creating News list on $SITE"
m365 spo list add --webUrl "$SITE" --title "News" --baseTemplate GenericList --allowContentTypes true || true

for field in \
  "NewsExcerpt|Text|Excerpt" \
  "NewsCategory|Choice|Category" \
  "NewsFeatured|Boolean|Featured" \
  "NewsPublishDate|DateTime|Publish date" \
  "NewsImage|Url|Image"; do
  IFS='|' read -r name type display <<< "$field"
  m365 spo field add --webUrl "$SITE" --listTitle "News" --name "$name" --type "$type" --displayName "$display" || true
done
# Category choices
m365 spo field set --webUrl "$SITE" --listTitle "News" --name NewsCategory --Choices '["Company","Product","People","Engineering","Customers","Workplace","Security"]' || true

echo "Registering News ticker (top placeholder)"
m365 spo customaction add --webUrl "$SITE" --title "NewsTicker" --location ClientSideExtension.ApplicationCustomizer \
  --clientSideComponentId 8f168a06-6f7c-48b1-b30b-0368c4aeceae \
  --clientSideComponentProperties '{"label":"Latest","maxItems":5,"rotateSeconds":7}' || true

echo "Done. Add the News Hub web part to a page and choose source 'News list', or publish news posts and keep the default Site Pages source."
