# RCDL website plan

RCDL wants visitors to see what happened, what changed for people and how they can help. Staff should be able to publish a story, reorder the homepage and correct an impact figure without editing website code.

**Current stage — content planning.** The 16 CSV files match the schema and preserve all 42 draft rows. All drafts are hidden. The build request script has passed simulated tests. Google Sheets import, Astro development and live publishing still need testing or implementation. No real events or impact figures have been supplied.

**Next decision — homepage content.** Confirm the public name, one-sentence mission, region, first story and official support destination before designing the first screen. Keep drafts private until reviewed.

[Visitor experience](#visitor-experience) · [Architecture](#architecture) · [CSV and Google Sheets](#csv-and-google-sheets) · [Publishing](#staff-publishing-and-operations) · [Costs](#budget-and-alternatives) · [Implementation](#implementation-sequence-and-acceptance)

## Visitor experience

| Route | Content and action |
|---|---|
| / | Organization name, one sentence about mission and region, and a persistent Donate link. A single featured story pairs a real photo with date, place, headline, one verified result and "See what happened". Follow with three selected stories, defaulting to the newest remaining events, an open need, and a link to volunteer. |
| /events/ | Latest first, 12 per page. Cards show a small photo, date, place, title, a two-line summary and optional measured result. Add year and donation type filters as the archive grows. Use linkable filtered pages with a clear reset. |
| /events/{slug}/ | Start with the result and main photo. Explain the need, what was given, and what happened. Add an ordered gallery with captions, dated follow-ups, approved acknowledgments and a relevant next action. Make the URL easy to share. |
| /support/ | Separate Give money, Give equipment, Fulfil a wish and Volunteer. Explain the process, link to verified hosted checkout or an official contact, and show only current needs. |
| /about/ | Mission, people responsible, region, official contact, available reports, registration details if applicable, privacy and photo removal contact. |

Use a light background, dark text and one accent for actions. On desktop, place the feature text beside the photo. On mobile, put the headline and action near the top and stack the cards. Avoid autoplay and carousels. Preserve keyboard navigation and visible focus. Use a text-first layout when photos cannot be published. Never invent statistics or use a past donation as evidence that a need is still open.

**Illustrative story only** — "The library received 24 books in June." An August update could say "The librarian recorded 61 loans in the first eight weeks." Keep those measures distinct. Do not present loans as unique readers. Link to a current book request only if one exists.

## Architecture

Editors maintain a private Google Sheet and Drive media folder. A publisher requests a build. Astro generates static pages and responsive images for Cloudflare Pages. The deployed files are the public snapshot. Visitors never need Google access. Edits become visible after a successful deployment.

1. A TypeScript prebuild script uses a read-only Google identity shared only on the publishing spreadsheet and media folder. Keep credentials in protected build secrets, away from browser code and untrusted previews. Read tabs with Sheets values.batchGet. Normalize dates, validate with Zod, reject duplicate IDs and broken references, restrict link domains and render plain text safely.
2. Map only explicitly public fields into Astro. Never ship raw rows, uploader details, source links, internal notes or hidden assets in HTML, JSON, search indexes, metadata or sitemaps. Fetch approved Drive images as binary files. Cache derivatives by file ID, revision and size when build caching permits. Strip GPS and other metadata, correct orientation and create responsive WebP files at up to 480, 960 and 1600 pixels using Sharp. Use content-hashed public filenames. Rebuild output from the current approved list each time.
3. Generate static HTML with Astro and minimal CSS and JavaScript. Include image dimensions and responsive sizes, prioritize the first visible image and lazy-load gallery photos. Link to normal pages so the core site works without JavaScript. Deploy the successful output to Cloudflare Pages. Visitor requests go to the CDN with no Google API requests.
4. Retry temporary Google failures with bounded backoff. On invalid core data or source outage, alert the maintainer and keep the previous deployment. Skip individual unavailable photos with a warning. For urgent takedowns, remove affected pages and images immediately via a clean emergency deployment, purge cached URLs, restrict old previews and verify direct links. A failed rebuild leaves previous content online. Copies downloaded by others cannot be recalled.

## CSV and Google Sheets

The [CSV files](../publishing/sheets/) define the initial structure for one private Google spreadsheet. Each file represents one tab. After setup, editors work only in Google Sheets. The build reads the production spreadsheet. Changes to the CSVs in Git do not overwrite live content.

| Task | Tabs to use |
|---|---|
| Set the organization name, contact and menu | Site, Navigation |
| Choose the lead story and order cards | Home |
| Edit the archive and individual story layout | EventList, EventDetail |
| Configure other pages | Support, About, Gallery, Reports |
| Change shared counts | Metrics |
| Record an event and its results | Events, Photos, Contributions, Updates |
| Manage open requests and public reports | Needs, Documents |

### One-time setup

1. Create a restricted Google spreadsheet. Import each UTF-8 CSV with a comma separator into a new sheet. Use the exact filename without `.csv` as the tab name, including capitalization. Remove the unused blank tab. For a first pilot, fill in Site, Home, Events and Metrics before working through the remaining pages.
2. Check all 16 headers against [schema version 2](../publishing/content-schema.json). Keep IDs and slugs as plain text. Freeze the first row and first column. Use filter views. CSV preserves values only, so configure the following rules in Sheets for all data rows.
3. Use the schema’s `choices` for dropdowns and the unique section names in `pages` for each page’s section dropdown. Use standard TRUE/FALSE checkboxes for visible, permission_confirmed and credit_approved. Require positive whole numbers for ranks and limits, and nonnegative whole numbers for counts. Apply date and time formats as described below.
4. Protect headers, existing IDs, approval fields, permissions, destinations and Site. Restrict production edits to trusted publishers. Collect volunteer drafts separately and copy only reviewed values. Keep consent records, private donor data and evidence outside build access.
5. Verify Home has nine section rows and Metrics has three entries. Confirm every imported draft is hidden. Use a private test copy to check one pinned event, one automatic slot and a zero count before connecting production.

### Maintaining the schema

Use UTF-8 CSV with a header row, comma separators and consistent column counts. Quote fields containing commas, quotes or line breaks and double embedded quotes. Preserve empty trailing fields. Read all rows with a CSV parser. Keep empty content tables as headers only.

For a schema change, update the schema, affected CSVs and this plan together. Back up the private spreadsheet, test the migration on a copy and apply only the necessary changes to production. Never reimport a template over a populated tab. Validate both sources with the same rules. A failed Google read must leave the last live site in place.

### Common rules

- Match headers by name. Reject missing, extra or duplicate headers and unsupported schema versions. Ignore wholly empty rows. Every other row needs a permanent first-column ID matching `^[A-Za-z][A-Za-z0-9_-]{0,63}# RCDL website plan

RCDL wants visitors to see what happened, what changed for people and how they can help. Staff should be able to publish a story, reorder the homepage and correct an impact figure without editing website code.

**Current stage — content planning.** The 16 CSV files match the schema and preserve all 42 draft rows. All drafts are hidden. The build request script has passed simulated tests. Google Sheets import, Astro development and live publishing still need testing or implementation. No real events or impact figures have been supplied.

**Next decision — homepage content.** Confirm the public name, one-sentence mission, region, first story and official support destination before designing the first screen. Keep drafts private until reviewed.

[Visitor experience](#visitor-experience) · [Architecture](#architecture) · [CSV and Google Sheets](#csv-and-google-sheets) · [Publishing](#staff-publishing-and-operations) · [Costs](#budget-and-alternatives) · [Implementation](#implementation-sequence-and-acceptance)

## Visitor experience

| Route | Content and action |
|---|---|
| / | Organization name, one sentence about mission and region, and a persistent Donate link. A single featured story pairs a real photo with date, place, headline, one verified result and "See what happened". Follow with three selected stories, defaulting to the newest remaining events, an open need, and a link to volunteer. |
| /events/ | Latest first, 12 per page. Cards show a small photo, date, place, title, a two-line summary and optional measured result. Add year and donation type filters as the archive grows. Use linkable filtered pages with a clear reset. |
| /events/{slug}/ | Start with the result and main photo. Explain the need, what was given, and what happened. Add an ordered gallery with captions, dated follow-ups, approved acknowledgments and a relevant next action. Make the URL easy to share. |
| /support/ | Separate Give money, Give equipment, Fulfil a wish and Volunteer. Explain the process, link to verified hosted checkout or an official contact, and show only current needs. |
| /about/ | Mission, people responsible, region, official contact, available reports, registration details if applicable, privacy and photo removal contact. |

Use a light background, dark text and one accent for actions. On desktop, place the feature text beside the photo. On mobile, put the headline and action near the top and stack the cards. Avoid autoplay and carousels. Preserve keyboard navigation and visible focus. Use a text-first layout when photos cannot be published. Never invent statistics or use a past donation as evidence that a need is still open.

**Illustrative story only** — "The library received 24 books in June." An August update could say "The librarian recorded 61 loans in the first eight weeks." Keep those measures distinct. Do not present loans as unique readers. Link to a current book request only if one exists.

## Architecture

Editors maintain a private Google Sheet and Drive media folder. A publisher requests a build. Astro generates static pages and responsive images for Cloudflare Pages. The deployed files are the public snapshot. Visitors never need Google access. Edits become visible after a successful deployment.

1. A TypeScript prebuild script uses a read-only Google identity shared only on the publishing spreadsheet and media folder. Keep credentials in protected build secrets, away from browser code and untrusted previews. Read tabs with Sheets values.batchGet. Normalize dates, validate with Zod, reject duplicate IDs and broken references, restrict link domains and render plain text safely.
2. Map only explicitly public fields into Astro. Never ship raw rows, uploader details, source links, internal notes or hidden assets in HTML, JSON, search indexes, metadata or sitemaps. Fetch approved Drive images as binary files. Cache derivatives by file ID, revision and size when build caching permits. Strip GPS and other metadata, correct orientation and create responsive WebP files at up to 480, 960 and 1600 pixels using Sharp. Use content-hashed public filenames. Rebuild output from the current approved list each time.
3. Generate static HTML with Astro and minimal CSS and JavaScript. Include image dimensions and responsive sizes, prioritize the first visible image and lazy-load gallery photos. Link to normal pages so the core site works without JavaScript. Deploy the successful output to Cloudflare Pages. Visitor requests go to the CDN with no Google API requests.
4. Retry temporary Google failures with bounded backoff. On invalid core data or source outage, alert the maintainer and keep the previous deployment. Skip individual unavailable photos with a warning. For urgent takedowns, remove affected pages and images immediately via a clean emergency deployment, purge cached URLs, restrict old previews and verify direct links. A failed rebuild leaves previous content online. Copies downloaded by others cannot be recalled.

## CSV and Google Sheets

The [CSV files](../publishing/sheets/) define the initial structure for one private Google spreadsheet. Each file represents one tab. After setup, editors work only in Google Sheets. The build reads the production spreadsheet. Changes to the CSVs in Git do not overwrite live content.

| Task | Tabs to use |
|---|---|
| Set the organization name, contact and menu | Site, Navigation |
| Choose the lead story and order cards | Home |
| Edit the archive and individual story layout | EventList, EventDetail |
| Configure other pages | Support, About, Gallery, Reports |
| Change shared counts | Metrics |
| Record an event and its results | Events, Photos, Contributions, Updates |
| Manage open requests and public reports | Needs, Documents |

### One-time setup

1. Create a restricted Google spreadsheet. Import each UTF-8 CSV with a comma separator into a new sheet. Use the exact filename without `.csv` as the tab name, including capitalization. Remove the unused blank tab. For a first pilot, fill in Site, Home, Events and Metrics before working through the remaining pages.
2. Check all 16 headers against [schema version 2](../publishing/content-schema.json). Keep IDs and slugs as plain text. Freeze the first row and first column. Use filter views. CSV preserves values only, so configure the following rules in Sheets for all data rows.
3. Use the schema’s `choices` for dropdowns and the unique section names in `pages` for each page’s section dropdown. Use standard TRUE/FALSE checkboxes for visible, permission_confirmed and credit_approved. Require positive whole numbers for ranks and limits, and nonnegative whole numbers for counts. Apply date and time formats as described below.
4. Protect headers, existing IDs, approval fields, permissions, destinations and Site. Restrict production edits to trusted publishers. Collect volunteer drafts separately and copy only reviewed values. Keep consent records, private donor data and evidence outside build access.
5. Verify Home has nine section rows and Metrics has three entries. Confirm every imported draft is hidden. Use a private test copy to check one pinned event, one automatic slot and a zero count before connecting production.

### Maintaining the schema

Use UTF-8 CSV with a header row, comma separators and consistent column counts. Quote fields containing commas, quotes or line breaks and double embedded quotes. Preserve empty trailing fields. Read all rows with a CSV parser. Keep empty content tables as headers only.

For a schema change, update the schema, affected CSVs and this plan together. Back up the private spreadsheet, test the migration on a copy and apply only the necessary changes to production. Never reimport a template over a populated tab. Validate both sources with the same rules. A failed Google read must leave the last live site in place.

### Common rules

- Match headers by name. Reject missing, extra or duplicate headers and unsupported schema versions. Ignore wholly empty rows. Every other row needs a permanent first-column ID . Require uniqueness ignoring case per tab. References use exact case. Never generate keys from row numbers.
- An eligible record has status approved AND visible TRUE. Other statuses are draft, review and archived. Blank flags mean false. Parse only real booleans and exact TRUE/FALSE strings. Reject unknown nonempty values. Validate required content for eligible rows. Warn on incomplete drafts without publishing them. Omit inactive sections and their children. Ignore spreadsheet filtering and hidden row formatting.
- All columns are required for eligible records unless optional below. Use typed dates displayed as YYYY-MM-DD and local times as HH:mm. Fetch unformatted serials, convert calendar days from the Sheets epoch 1899-12-30 and time fractions to minutes. Accept strictly validated ISO date strings and HH:mm as alternatives. Evaluate today once in Site.timezone. Do not use server-local midnight.
- Use plain text with escaped output. Reject formulas and active markup. Set title and heading limits of 120 characters, summaries 280, button labels 40, alt text 250 and descriptions or body 10000. Use positive integer display_order, smaller first, then stable ID. Use spaced ranks such as 10, 20, 30. Block duplicate active ranks within a page. Other ties use ID. Never sort by physical row.
- Allow generated internal paths beginning with a single slash or approved HTTPS destinations. Validate parsed host, path and scheme. Reject credentials, protocol-relative links and unexpected redirects. Maintain the donation destination allowlist outside the spreadsheet and require independent verification for changes. Use hosted checkout. Never collect payment credentials in Sheets.

### Page tabs

One row represents a section or individual homepage slot. block_id is stable, section selects a supported template, display_order moves it. Optional heading and body provide public copy. button_label and destination_url are an optional pair. item_limit caps lists and sets archive page size, 1 to 48. Blank means all except archive defaults to 12. item_id is optional and restricted as below. Render no empty lists. Shared layouts, new section types and new routes require developer changes. Headings, existing sections, order, images, copy, links and counts require only publishing.

| Tab | Route and binding |
|---|---|
| Home | / uses intro for mission, featured for the lead event and one card per additional event. metrics, updates and needs pull approved lists. action links to support. |
| EventList | /events/ uses intro, metrics and archive. Sort by descending date, descending local time (missing times last), then event_id. Years and contribution types filter the full eligible collection before pagination. |
| EventDetail | /events/{slug}/ uses one reusable template. story gets the current Events record. photos, contributions and updates join by event_id. action supplies the shared support link. Never create a new sheet per event. |
| Support | /support/ uses intro, money, equipment, wish, volunteer and needs. Give each action clear instructions and a verified destination. The money button defaults to Site donation settings. |
| About | /about/ uses intro, mission, team, metrics, contact, privacy and reports. Contact and privacy use Site defaults. Repeat team rows for individual approved biographies. |
| Gallery | Optional /gallery/ uses intro and photos from eligible events in archive order then photo order. |
| Reports | Optional /reports/ uses intro and documents ordered by descending report_year then ID. |

Use seeded section names exactly. Allow one instance per section except card and team. Require a public intro on Home, archive on EventList, story on EventDetail, at least one support method and About contact before launch. Suppress optional routes and their navigation when empty. Intro needs real copy. Use the page intro heading and body for metadata, event title and summary for detail metadata and first eligible photo for sharing. Use the organization name as fallback title.

**Homepage example with fictional IDs.** Enter E017 in Home D3 (featured), E004 in D5 (first card) and leave D6 and D7 blank. Check the section column first if rows have moved. Approve and show these rows and the linked events. Reserve all eligible explicit picks first. Fill blanks with the newest remaining eligible events, featured first then cards in display order. Skip hidden or unavailable picks with a warning and fill from the same pool. Reject duplicate explicit IDs and unknown IDs. With fewer events than slots, omit unfilled slots. With no events, retain the mission and support link. Hiding a slot removes that slot. Hiding an event removes it everywhere. Neither changes the dates of other stories.

For metrics, needs, updates, gallery photos and document lists, item_id can select a single corresponding record. Suppress a hidden selection. Otherwise use the list order. Leave item_id blank for all other sections including event-specific children. Home updates use the newest eligible follow-ups across events. About reports uses Documents.

### Shared data dictionary

| Tab | Required information, exceptions and behavior |
|---|---|
| Site | Exactly one approved main row. public_name, IANA timezone, BCP 47 locale, public email, donate_url, donate_label and privacy_url. Confirm ownership. No secrets. |
| Navigation | link_id, area header/footer/both, display_order, label and destination_url. Sort each area independently. Persistent Donate uses Site. |
| Metrics | metric_id, label, mode and display_order. Manual counts require nonnegative integer value, as_of and source_internal. Optional period_start must precede or equal as_of. Display period and label with count. Never treat blank as zero. |
| Events | event_id, title, permanent unique lowercase slug with single internal hyphens, event_date, safe public_place, summary, description and internal uploaded_by. local_time optional. Optional nonnegative whole impact_value requires impact_unit and impact_source_internal together. Never publish a future activity as complete. Keep redirect history if a slug changes. |
| Photos | photo_id, event_id, display_order, drive_file_id, alt_text and permission_confirmed TRUE. caption optional. Check file membership in the approved folder and accepted raster image type. Lowest rank is cover. Reject duplicate files within one event. Keep a text-only fallback. |
| Contributions | contribution_id, event_id, type money/equipment/wish, public_description. Optional public_credit requires credit_approved TRUE to display. Otherwise strip the name everywhere. Review description for accidental disclosures. Sort by ID. |
| Updates | update_id, event_id, update_date between event date and today, impact_summary. Newest date first then ID. Each update adds history. |
| Needs | need_id, title, type money/equipment/wish, description, destination_url, review_by and display_order. Optional event_id links to a public event. Hide expired needs after review_by and omit links to hidden events. Review standalone text separately. |
| Documents | document_id, title, four-digit report_year, verified public destination_url. Check reports for sensitive information before release. |

**Counts.** To revise people reached, use Metrics row people. Enter the verified deduplicated figure in D, optional start in E, through date in F and private evidence reference in H. Keep evidence outside the spreadsheet. Check status and visibility on both the metric and the page section. Do not add overlapping attendance totals. For event_count leave value, dates and source blank. Compute the number of distinct eligible completed events at build time before pagination. To publish an independently verified historical total, switch to manual and relabel the scope. Never substitute attendance for unique people. Event-specific results belong on Events and later outcomes on Updates.

## Staff publishing and operations

1. Create a private Drive media folder and use the production spreadsheet prepared above. Grant a dedicated build identity read-only access only to these sources. Use a separate staging spreadsheet and media for preview. Keep production credentials away from pull requests. Configure the build with spreadsheet ID, folder ID, approved hosts and a server-only Google credential. Never prefix secrets with PUBLIC_.
2. Implement the Astro pipeline described in Architecture before enabling publication. Configure the Cloudflare Pages production branch, build command npm run build with ingestion as prebuild, and output dist. Pin Node and dependencies. Create a production branch deploy hook.
3. Create a separate blank Google spreadsheet shared only with trusted publishers. In Extensions > Apps Script paste the [build request script](../publishing/request-build.gs), add the script property PAGES_HOOK with the generated URL, save, reopen and authorize. Everyone with script editing access must be trusted with the hook. Rotate on access changes. No hook in cells. Optionally install a daily time trigger for requestBuild. Scheduled builds also publish approved edits. Enable only after review controls are tested.
4. To edit, work in draft, add photos, confirm rights, check dates, links and counts, then approve and enable visibility. In the separate sheet choose RCDL > Publish website. The script requests a build and limits repeat requests for two minutes. A request does not prove deployment. Verify production status in Pages and check the affected URL on a phone. Record the deployment ID, time, publisher and result in a restricted log. The script does not write deployment status back.
5. For errors report tab, row, ID and field without raw private data. Resolve and republish. Keep the last successful release online for ordinary failures. For an urgent removal follow the takedown procedure in Architecture immediately. Never roll back to a release containing withdrawn photos. Back up the spreadsheet and test restore with a second trained publisher.

## Budget and alternatives

- Target zero recurring hosting cost for a modest archive. [Cloudflare Pages static requests](https://developers.cloudflare.com/pages/functions/pricing/) are free and unlimited. [Free plan limits](https://developers.cloudflare.com/pages/platform/limits/) include 500 builds per month, 20 minutes per build and 20,000 files per site. Daily refresh plus manual publishing leaves ample build count for a small team. Use [deploy hooks](https://developers.cloudflare.com/pages/configuration/deploy-hooks/) only from trusted automation.
- [Sheets API](https://developers.google.com/workspace/sheets/api/limits) has no additional charge and allows 300 reads per minute per project. [Drive quotas](https://developers.google.com/workspace/drive/api/guides/quotas) and available storage should be checked for the organization's account. [Drive thumbnail URLs](https://developers.google.com/workspace/drive/api/reference/rest/v3/files) are short-lived. Budget separately for a custom domain, extra storage, payment processing and maintenance.
- [Astro collections](https://docs.astro.build/en/guides/content-collections/) support remote build-time content and [Astro images](https://docs.astro.build/en/guides/images/) support build-time processing. Use a single optimization pass. [An Eleventy spreadsheet project](https://github.com/sjgknight/kb) illustrates a similar editorial model. Eleventy is viable if the maintainer prefers it. Browser-side Sheets fetching adds a network dependency and makes private-field control harder. A database becomes useful for live inventory, member accounts or transactional workflows.
- [charity: water's Molembe page](https://www.charitywater.org/projects/65-85?campaign_id=6005) pairs photographs with people served, location, project details and acknowledgment. Borrow the presentation pattern. Its hosting costs and technology are unverified.
- At 500 events with 8 photos and 3 sizes each, images alone consume 12,000 files. Track build duration and file count. Evaluate incremental image processing and separate object storage at 15,000 total files or repeated 10-minute builds. Check pricing before migration.

## Implementation sequence and acceptance

1. **Content pilot.** Confirm public name, mission, region, time zone, official donation URL, contact and approver. Enter three real events including a photo-free story, mixed contributions and a follow-up. Validate the editorial workflow with a volunteer.
2. **Prototype.** Build the homepage, archive, event detail, support and about templates against local fixtures. Test on a small phone, with keyboard only and with JavaScript disabled. A visitor should reach a story or donation destination in one click from home.
3. **Connect and test.** Implement ingestion, image processing, preview and publication. Test photo order ties, hidden parents, withdrawn credits, missing images, expired needs and failed API reads. Search generated files for private test markers. Confirm no Google calls in the browser. Verify a correction reaches production and a removed image URL stops working.
4. **Launch.** Test on throttled mobile with a cold cache. Aim for under 500 KB initial homepage transfer, under 30 KB compressed JavaScript, largest contentful paint within 2.5 seconds and layout shift at most 0.1. Verify links, previews, sitemap, accessibility and donation handoff. Record actual publish delay. Train a backup editor and rehearse rollback without restoring withdrawn material.
5. **Review monthly.** Check open requests, broken links, build failures, storage and mobile performance. If using analytics, measure story opens and donation handoffs separately from completed gifts. Only the payment provider can confirm receipt in this design.

### Additional release tests

Use fictional fixtures outside production. Check that a blank slot before a pinned card cannot steal that card, a hidden parent suppresses every derivative and social preview, a zero manual count displays while a blank blocks approval, and changing one count updates all linked pages. Test midnight expiry, duplicate slugs, consent withdrawal, blocked checkout URLs, repeated publish requests, failed builds and corrected releases. Confirm an editor can complete the cycle without repository access. Record observed latency. No instant updates are promised.
