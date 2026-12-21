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
