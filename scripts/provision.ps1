# Provision the optional News list + ticker on a site.
# Uses CLI for Microsoft 365 (https://pnp.github.io/cli-microsoft365/)
# Usage: ./scripts/provision.ps1 -Site https://contoso.sharepoint.com/sites/intranet
param([Parameter(Mandatory = $true)][string]$Site)
$ErrorActionPreference = 'Continue'
if (-not (Get-Command m365 -ErrorAction SilentlyContinue)) { throw "Install CLI for Microsoft 365: npm i -g @pnp/cli-microsoft365" }
m365 status *> $null; if ($LASTEXITCODE -ne 0) { m365 login }

m365 spo list add --webUrl $Site --title "News" --baseTemplate GenericList --allowContentTypes true
m365 spo field add --webUrl $Site --listTitle "News" --name NewsExcerpt --type Text --displayName "Excerpt"
m365 spo field add --webUrl $Site --listTitle "News" --name NewsCategory --type Choice --displayName "Category"
m365 spo field add --webUrl $Site --listTitle "News" --name NewsFeatured --type Boolean --displayName "Featured"
m365 spo field add --webUrl $Site --listTitle "News" --name NewsPublishDate --type DateTime --displayName "Publish date"
m365 spo field add --webUrl $Site --listTitle "News" --name NewsImage --type Url --displayName "Image"
m365 spo field set --webUrl $Site --listTitle "News" --name NewsCategory --Choices '["Company","Product","People","Engineering","Customers","Workplace","Security"]'

m365 spo customaction add --webUrl $Site --title "NewsTicker" --location ClientSideExtension.ApplicationCustomizer --clientSideComponentId 8f168a06-6f7c-48b1-b30b-0368c4aeceae --clientSideComponentProperties '{"label":"Latest","maxItems":5,"rotateSeconds":7}'
Write-Host "Done. Add the News Hub web part to a page."
