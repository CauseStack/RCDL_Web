# Google Sheets build checklist

Use one spreadsheet with 20 named tabs. The [local preview](../README.md#one-spreadsheet-with-20-tabs) reads the same structure from separate CSVs.


Use this when moving the repository CSV exports into Google Sheets.

For the recommended Drive ownership/media layout and ongoing sheet change
workflow, read [Google Drive and Sheets operations](google-drive-and-sheets.md).
For Node/pnpm installation, project dependencies and Astro build/preview
commands, read [the Astro build guide](astro-build-guide.md).

## 1. Create the spreadsheet

Recommended: create one workbook instead of uploading 20 CSV files separately:

- [ ] Install Python Excel support with
  `python -m pip install -r publishing/requirements-excel.txt`.
- [ ] From the repository root run
  `python publishing/create-content-workbook.py`.
- [ ] Upload `../RCDL-content.xlsx` to Google Drive and open it with Google Sheets,
  or in Google Sheets choose File > Import > Upload and import as a spreadsheet.
- [ ] Confirm the converted spreadsheet has all 20 tabs with the exact names
  below. The workbook generator preserves those names and header rows.

The converter adds filterable headers, frozen IDs and dropdowns. After Google conversion check that the rules survived. Replace the TRUE/FALSE dropdowns in visible, permission_confirmed and credit_approved with standard checkboxes if desired. Preserve each value, especially the FALSE permissions on event photos. Protect headers, IDs, approval fields and payment links in Sheets.

Manual alternative:

- [ ] Import each file as plain text (disable automatic number, date and formula conversion) in `publishing/sheets/` into a new Google tab.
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
- [ ] An API key does not make a private spreadsheet public.

Private sheet build:

- [ ] Create a Google Cloud service account or OAuth credential with Sheets read
  access.
- [ ] Share the private spreadsheet directly with the service account email, or
  provide a short-lived `GOOGLE_ACCESS_TOKEN` for an authorized build.
- [ ] Set `GOOGLE_SERVICE_ACCOUNT_JSON` to the JSON content, or
  `GOOGLE_SERVICE_ACCOUNT_FILE` to a protected build-time file path.
- [ ] Use `pnpm build:private` (or set `RCDL_SHEET_MODE=private`) instead of the
  public build command.
- [ ] API-key and gviz public access are not used in private mode.

## 3. Configure the build

- [ ] Copy `.env.example` to `.env`.
- [ ] Set `RCDL_SHEET_URL=https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit`
- [ ] Set `RCDL_SHEET_MODE=public` or `RCDL_SHEET_MODE=private`, or use the
  `:public`/`:private` scripts.
- [ ] For public mode, optionally set `GOOGLE_API_KEY=<key>` for API fallback.
- [ ] For private mode, set `GOOGLE_ACCESS_TOKEN`, or service-account JSON/file.
- [ ] Never commit `.env` or credentials.
- [ ] Do not put `RCDL_SHEET_URL` in Astro/browser code; it is build-only.

## 4. Validate and build

- [ ] Node.js and pnpm are installed. Open a new PowerShell window if PATH
  changed during installation.
- [ ] If `pnpm` is not found in an existing PowerShell window, set it for that
  session:

  ```powershell
  $env:PATH = "C:\Program Files\nodejs;$env:APPDATA\npm;" + $env:PATH
  pnpm --version
  ```

- [ ] Public: run `pnpm content:public` or `pnpm build:public`.
- [ ] Private: run `pnpm content:private` or `pnpm build:private`.
- [ ] The content command fetches and validates the Google tabs and writes
  `src/generated/content.json`.
- [ ] Run the matching public/private build command for the full Astro output.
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
