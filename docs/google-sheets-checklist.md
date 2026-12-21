# Google Sheets build checklist

Use this when moving the repository CSV exports into Google Sheets.

## 1. Create the spreadsheet

- [ ] Export/import each file in `publishing/sheets/` into a new Google tab.
- [ ] Name every tab exactly as the filename (for example `Site`, `Products`,
  `ProductPhotos`); capitalization and spaces matter.
- [ ] Keep the exact first header row from the CSV.
- [ ] Remove extra blank named tabs from the final spreadsheet.
- [ ] For 20 tabs, match every name and header in `publishing/content-schema.json`.

## 2. Choose sheet access

Simplest supported public build:

- [ ] Set sharing to **Anyone with the link: Viewer** (or publish it for public
  reading).
- [ ] Open the normal spreadsheet edit/share URL; do not use a downloaded CSV
  URL.
- [ ] No token is required for the public gviz CSV read.

Optional API fallback:

- [ ] If desired, create a Google API key and set `GOOGLE_API_KEY`.
- [ ] Confirm the Sheets API is enabled for the Google Cloud project.
- [ ] An API key does not make a private spreadsheet public. Private/authenticated
  sheet access is not supported by the current URL-only importer.

If the sheet must remain private, do not assume the URL alone will work. The
current implementation needs an authorized OAuth/service-account integration;
it is not implemented here.

## 3. Configure the build

- [ ] Copy `.env.example` to `.env`.
- [ ] Set `RCDL_SHEET_URL=https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit`
- [ ] Optionally set `GOOGLE_API_KEY=<key>` for public API fallback.
- [ ] Never commit `.env` or credentials.
- [ ] Do not put `RCDL_SHEET_URL` in Astro/browser code; it is build-only.

## 4. Validate and build

- [ ] Run `pnpm content` to fetch and validate the Google tabs and write
  `src/generated/content.json`.
- [ ] Run `pnpm check`.
- [ ] Run `pnpm build`.
- [ ] Confirm the build is static; Astro output should contain no build-time
  Google API requests.
- [ ] If a tab/read/header fails, fix the sheet and rerun; repository CSV files
  are not used as build fallback.

## 5. Sheet data checks

- [ ] Exactly one `Site` row is approved and visible.
- [ ] Approved/visible strings are exactly `approved` and `TRUE`.
- [ ] Each tab's first-column IDs are unique case-insensitively.
- [ ] Event slugs and product slugs are permanent, unique and URL-safe.
- [ ] Internal photo `drive_file_id` values are not exposed in the Astro snapshot.
- [ ] Product, event and need references point to approved public records.
- [ ] Donation/product enquiry destinations are reviewed independently.
- [ ] Remove/replace demo fixtures in CSVs and the uploaded sheet before launch.
