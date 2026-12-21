# RCDL website | Project knowledge and operating guide

## Decision record and implementation status

The nonprofit wants to attract donors and volunteers through dated stories, real event photos and measurable follow-up results. The user selected Astro with build-time data and image processing. Optimize for fast mobile access, low operating cost and staff independence. The workbook is the editorial source. The lightweight site data store is the generated HTML and responsive files, plus small public JSON indexes only where needed for filtering. A visitor never waits for Google. Images are prepared at build time and downloaded by visitors only as needed.

Delivered locally are the v2 workbook, schema.json, this specification, AGENTS.md and a build request script. Astro, Google account permissions, production credentials, hosting, preview and the build pipeline still need implementation and live testing. The rules below describe the contract for that implementation. The starter rows are suggestions, all unpublished. RCDL is a working name. Confirm mission, locale, time zone, domain, media rights, contact, approvers and official payment destination. No organization statistics or real events have been supplied.

## Workbook contract v2

Open the XLSX as Google Sheets and save a native copy. Keep sharing restricted. Verify the 17 tabs, date formatting, dropdowns and filters after conversion. Freeze row 1 and column A. Extend validation beyond row 501 as needed. Never cap the importer at 501. Protect headers, existing IDs, status, permissions, destinations and the Site tab. Keep the production workbook editable only by trusted publishers. For volunteer intake use a separate draft copy and have a reviewer copy checked values to production. Editing an already approved record can otherwise bypass review during a scheduled build. Keep original drafts, donor details, consent records and evidence outside build access.

### Common rules

- START.HERE is human guidance only. schema.json lists the other 16 tabs and exact columns. Match headers by name. Reject missing, extra or duplicate headers and unsupported schema versions. Ignore wholly empty rows. Every other row needs a permanent first-column ID matching ^[A-Za-z][A-Za-z0-9_-]{0,63}$. Require uniqueness ignoring case per tab. References use exact case. Never generate keys from row numbers.
- An eligible record has status approved AND visible TRUE. Other statuses are draft, review and archived. Blank flags mean false. Parse only real booleans and exact TRUE/FALSE strings. Reject unknown nonempty values. Validate required content for eligible rows. Warn on incomplete drafts without publishing them. Omit inactive sections and their children. Ignore spreadsheet filtering and hidden row formatting.
- All columns are required for eligible records unless optional below. Use typed dates displayed as YYYY-MM-DD and local times as HH:mm. Fetch unformatted serials, convert calendar days from the Sheets epoch 1899-12-30 and time fractions to minutes. Accept strictly validated ISO date strings and HH:mm as alternatives. Evaluate today once in Site.timezone. Do not use server-local midnight.
- Use plain text with escaped output. Reject formulas and active markup. Set title and heading limits of 120 characters, summaries 280, button labels 40, alt text 250 and descriptions or body 10000. Use positive integer display_order, smaller first, then stable ID. Use spaced ranks such as 10, 20, 30. Block duplicate active ranks within a page. Other ties use ID. Never sort by physical row.
- Allow generated internal paths beginning with a single slash or approved HTTPS destinations. Validate parsed host, path and scheme. Reject credentials, protocol-relative links and unexpected redirects. Maintain the donation destination allowlist outside the workbook and require independent verification for changes. Use hosted checkout. Never collect payment credentials in Sheets.

### Page tabs

One row represents a section or individual homepage slot. block_id is stable, section selects a supported template, display_order moves it. Optional heading and body provide public copy. button_label and destination_url are an optional pair. item_limit caps lists and sets archive page size, 1 to 48. Blank means all except archive defaults to 12. item_id is optional and restricted as below. Render no empty lists. Shared layouts, new section types and new routes require developer changes. Headings, existing sections, order, images, copy, links and counts require only publishing.

| Tab | Route and binding |
|---|---|
| Home | / uses intro for mission, featured for the lead event and one card per additional event. metrics, updates and needs pull approved lists. action links to support. |
| EventList | /events/ uses intro, metrics and archive. Archive always uses newest first. Years and contribution types filter the full eligible collection before pagination. |
| EventDetail | /events/{slug}/ uses one reusable template. story gets the current Events record. photos, contributions and updates join by event_id. action supplies the shared support link. Never create a new sheet per event. |
| Support | /support/ uses intro, money, equipment, wish, volunteer and needs. Give each action clear instructions and a verified destination. The money button defaults to Site donation settings. |
| About | /about/ uses intro, mission, team, metrics, contact, privacy and reports. Contact and privacy use Site defaults. Repeat team rows for individual approved biographies. |
| Gallery | Optional /gallery/ uses intro and photos from eligible events in archive order then photo order. |
| Reports | Optional /reports/ uses intro and documents ordered by descending report_year then ID. |

Use seeded section names exactly. Allow one instance per section except card and team. Require a public intro on Home, archive on EventList, story on EventDetail, at least one support method and About contact before launch. Suppress optional routes and their navigation when empty. Intro needs real copy. Use the page intro heading and body for metadata, event title and summary for detail metadata and first eligible photo for sharing. Use the organization name as fallback title.

**Homepage example with fictional IDs.** Enter E017 in Home D3 (featured), E004 in D5 (first card) and leave D6 and D7 blank. Check the section column first if rows have moved. Approve and show these rows and the linked events. Reserve all eligible explicit picks first. Fill blanks with the newest remaining eligible events, featured first then cards in display order. Skip hidden or unavailable picks with a warning and fill from the same pool. Reject duplicate explicit IDs and unknown IDs. With fewer events than slots, omit unfilled slots. With no events, retain the mission and support link. Hiding a slot removes that slot. Hiding an event removes it everywhere. Neither changes the dates of other stories.

For metrics, needs, updates, gallery photos and document lists, item_id can select a single corresponding record. Suppress a hidden selection. Otherwise use the list order. Leave item_id blank for all other sections including event-specific children. Home updates use the newest eligible follow-ups across events. About reports uses Documents. To migrate v1, rank events by homepage_priority then newest date, map the first to featured and the rest to cards as desired. Remove the old column and add Needs.display_order.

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

**Counts.** To revise people reached, use Metrics row people. Enter the verified deduplicated figure in D, optional start in E, through date in F and private evidence reference in H. Keep evidence outside the workbook. Check status and visibility on both the metric and the page section. Do not add overlapping attendance totals. For event_count leave value, dates and source blank. Compute the number of distinct eligible completed events at build time before pagination. To publish an independently verified historical total, switch to manual and relabel the scope. Never substitute attendance for unique people. Event-specific results belong on Events and later outcomes on Updates.

### Staff publishing and operations

1. Create a private Drive media folder and production workbook. Grant a dedicated build identity read-only access only to these sources. Use a separate staging workbook and media for preview. Keep production credentials away from pull requests. Configure the build with workbook ID, folder ID, approved hosts and a server-only Google credential. Never prefix secrets with PUBLIC_.
2. Implement the Astro pipeline below before enabling publication. Configure the Cloudflare Pages production branch, build command npm run build with ingestion as prebuild, and output dist. Pin Node and dependencies. Create a production branch deploy hook.
3. Create a separate blank Google spreadsheet shared only with trusted publishers. In Extensions > Apps Script paste Publish.gs, add the script property PAGES_HOOK with the generated URL, save, reopen and authorize. Everyone with script editing access must be trusted with the hook. Rotate on access changes. No hook in cells. Optionally install a daily time trigger for requestBuild. Scheduled builds also publish approved edits. Enable only after review controls are tested.
4. To edit, work in draft, add photos, confirm rights, check dates, links and counts, then approve and enable visibility. In the separate sheet choose RCDL > Publish website. The script requests a build and limits repeat requests for two minutes. A request does not prove deployment. Verify production status in Pages and check the affected URL on a phone. Record the deployment ID, time, publisher and result in a restricted log. The script does not write deployment status back.
5. For errors report tab, row, ID and field without raw private data. Resolve and republish. Keep the last successful release online for ordinary failures. For an urgent removal follow the takedown procedure below immediately. Never roll back to a release containing withdrawn photos. Back up the workbook and test restore with a second trained publisher.

### Additional release tests

Use fictional fixtures outside production. Check that a blank slot before a pinned card cannot steal that card, a hidden parent suppresses every derivative and social preview, a zero manual count displays while a blank blocks approval, and changing one count updates all linked pages. Test midnight expiry, duplicate slugs, consent withdrawal, blocked checkout URLs, repeated publish requests, failed builds and corrected releases. Confirm an editor can complete the cycle without repository access. Record observed latency. No instant updates are promised.

## Original plan retained for context

The following is the complete v1 reference. The v2 contract above takes precedence, especially the workbook import, slot ordering, publisher-only controls and metric rules. The previous CSVs are historical only.
# RCDL website and publishing plan

The first screen should answer three questions. What does the organization do, what happened recently, and how can I help? Assume occasional updates, a small editorial team, one local time zone and an existing donation destination to be confirmed. Use RCDL as a working name until branding is supplied.

## Visitor experience

| Route | Content and action |
|---|---|
| / | Organization name, one sentence about mission and region, and a persistent Donate link. A single featured story pairs a real photo with date, place, headline, one verified result and “See what happened”. Follow with the three newest other events, an open need, and a link to volunteer. |
| /events/ | Latest first, 12 per page. Cards show a small photo, date, place, title, a two-line summary and optional measured result. Add year and donation type filters as the archive grows. Use linkable filtered pages with a clear reset. |
| /events/{slug}/ | Start with the result and main photo. Explain the need, what was given, and what happened. Add an ordered gallery with captions, dated follow-ups, approved acknowledgments and a relevant next action. Make the URL easy to share. |
| /support/ | Separate Give money, Give equipment, Fulfil a wish and Volunteer. Explain the process, link to verified hosted checkout or an official contact, and show only current needs. |
| /about/ | Mission, people responsible, region, official contact, available reports, registration details if applicable, privacy and photo removal contact. |

Use a light background, dark text and one accent for actions. On desktop, place the feature text beside the photo. On mobile, put the headline and action near the top and stack the cards. Avoid autoplay and carousels. Preserve keyboard navigation and visible focus. Use a text-first layout when photos cannot be published. Never invent statistics or use a past donation as evidence that a need is still open.

**Illustrative story only** — “The library received 24 books in June.” An August update could say “The librarian recorded 61 loans in the first eight weeks.” Keep those measures distinct. Do not present loans as unique readers. Link to a current book request only if one exists.

## Editing model

Import each CSV in starter as a separate tab in one private Google workbook. Freeze the header, protect IDs and approval columns, use filter views, and set validation as below. The templates contain headers only. Keep private donor records, consent evidence, payment references and sensitive beneficiary details in a separate restricted location inaccessible to the build.

| Tab | Rules |
|---|---|
| Events | One row per completed activity. Assign a permanent event_id such as E001 and unique lowercase URL slug. Require title, summary, description, public_place, event_date and uploader. Use YYYY-MM-DD and optional local HH:mm. Use a safe regional label for sensitive locations. Optional impact_value and impact_unit must appear together, with a source checked by the reviewer. |
| Photos | One row per image, joined by event_id. Paste a Drive file ID from the dedicated media folder. Require descriptive alt_text, positive display_order, permission_confirmed and visible. The lowest approved order becomes the cover. Break ties by photo_id. A folder alone never authorizes publication. |
| Contributions | Multiple rows per event support mixed donations. Choose money, equipment or wish. Describe the contribution in public_description. Only show public_credit with explicit credit_approved. Leave blank for anonymous support. No financial ledger here. |
| Updates | Append one dated result per row. Display newest first within the event. Preserve the original event date and keep the archive order unchanged. |
| Needs | Optional open requests. Include a clear title, description, type, official contact or approved destination and review_by date. Link to an event only when relevant. Recheck or close requests before their deadline. |

All visible, approval and permission fields are checkboxes defaulting to FALSE. Use draft, review, approved for status. Publish events only when approved and visible. Child rows must independently be approved and visible, and their parent must be public. Photos also require permission. Needs must be approved, visible and within their review date. Omit links to hidden parents. Rebuild daily for expiry, and monitor failed runs.

For the feature, choose the lowest positive homepage_priority among public events, breaking ties by newest event date/time then event_id. Blank means unranked. Fall back to the newest story. The archive always sorts by descending date, descending time with unknown times last, then event_id. Keep upcoming events outside this feed. Never total overlapping beneficiary counts.

## Publication and delivery

1. An editor adds the event and uploads originals to a restricted Drive folder organized by event ID. A reviewer verifies facts, names, usage permissions, safe locations, public text and donation destinations. Restrict who can change approvals. For a larger volunteer team use a separate reviewer-controlled publishing workbook.
2. A reviewer triggers a Cloudflare Pages deployment from a restricted Apps Script action or the dashboard. Keep the hook URL secret. Use a daily scheduled refresh as backup. Show the last successful publication time separately from the time a build was requested.
3. A TypeScript prebuild script uses a read-only Google identity shared only on the publishing workbook and media folder. Keep credentials in protected build secrets, away from browser code and untrusted previews. Read tabs with Sheets values.batchGet. Normalize dates, validate with Zod, reject duplicate IDs and broken references, restrict link domains and render plain text safely.
4. Map only explicitly public fields into Astro. Never ship raw rows, uploader details, source links, internal notes or hidden assets in HTML, JSON, search indexes, metadata or sitemaps. Fetch approved Drive images as binary files. Cache derivatives by file ID, revision and size when build caching permits. Strip GPS and other metadata, correct orientation and create responsive WebP files at up to 480, 960 and 1600 pixels using Sharp. Use content-hashed public filenames. Rebuild output from the current approved list each time.
5. Generate static HTML with Astro and minimal CSS and JavaScript. Include image dimensions and responsive sizes, prioritize the first visible image and lazy-load gallery photos. Link to normal pages so the core site works without JavaScript. Deploy the successful output to Cloudflare Pages. Visitor requests go to the CDN with no Google API requests.
6. Retry temporary Google failures with bounded backoff. On invalid core data or source outage, alert the maintainer and keep the previous deployment. Skip individual unavailable photos with a warning. For urgent takedowns, remove affected pages and images immediately via a clean emergency deployment, purge cached URLs, restrict old previews and verify direct links. A failed rebuild leaves previous content online. Copies downloaded by others cannot be recalled.

## Budget and alternatives

- Target zero recurring hosting cost for a modest archive. [Cloudflare Pages static requests](https://developers.cloudflare.com/pages/functions/pricing/) are free and unlimited. [Free plan limits](https://developers.cloudflare.com/pages/platform/limits/) include 500 builds per month, 20 minutes per build and 20,000 files per site. Daily refresh plus manual publishing leaves ample build count for a small team. Use [deploy hooks](https://developers.cloudflare.com/pages/configuration/deploy-hooks/) only from trusted automation.
- [Sheets API](https://developers.google.com/workspace/sheets/api/limits) has no additional charge and allows 300 reads per minute per project. [Drive quotas](https://developers.google.com/workspace/drive/api/guides/quotas) and available storage should be checked for the organization's account. [Drive thumbnail URLs](https://developers.google.com/workspace/drive/api/reference/rest/v3/files) are short-lived. Budget separately for a custom domain, extra storage, payment processing and maintenance.
- [Astro collections](https://docs.astro.build/en/guides/content-collections/) support remote build-time content and [Astro images](https://docs.astro.build/en/guides/images/) support build-time processing. Use a single optimization pass. [An Eleventy spreadsheet project](https://github.com/sjgknight/kb) illustrates a similar editorial model. Eleventy is viable if the maintainer prefers it. Browser-side Sheets fetching adds a network dependency and makes private-field control harder. A database becomes useful for live inventory, member accounts or transactional workflows.
- [charity: water's Molembe page](https://www.charitywater.org/projects/65-85?campaign_id=6005) pairs photographs with people served, location, project details and acknowledgment. Borrow the presentation pattern. Its hosting costs and technology are unverified.
- At 500 events with 8 photos and 3 sizes each, images alone consume 12,000 files. Track build duration and file count. Evaluate incremental image processing and separate object storage at 15,000 total files or repeated 10-minute builds. Check pricing before migration.

## Implementation sequence and acceptance

1. **Content pilot.** Confirm public name, mission, region, time zone, official donation URL, contact and approver. Enter three real events including a photo-free story, mixed contributions and a follow-up. Validate the editorial workflow with a volunteer.
2. **Prototype.** Build the homepage, archive, event detail, support and about templates against local fixtures. Test on a small phone, with keyboard only and with JavaScript disabled. A visitor should reach a story or donation destination in one click from home.
3. **Connect and test.** Implement ingestion, image processing, preview and publication. Test priority ties, hidden parents, withdrawn credits, missing images, expired needs and failed API reads. Search generated files for private test markers. Confirm no Google calls in the browser. Verify a correction reaches production and a removed image URL stops working.
4. **Launch.** Test on throttled mobile with a cold cache. Aim for under 500 KB initial homepage transfer, under 30 KB compressed JavaScript, largest contentful paint within 2.5 seconds and layout shift at most 0.1. Verify links, previews, sitemap, accessibility and donation handoff. Record actual publish delay. Train a backup editor and rehearse rollback without restoring withdrawn material.
5. **Review monthly.** Check open requests, broken links, build failures, storage and mobile performance. If using analytics, measure story opens and donation handoffs separately from completed gifts. Only the payment provider can confirm receipt in this design.

