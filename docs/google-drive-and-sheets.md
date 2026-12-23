# Google Drive and Sheets operations guide

For the single CSV and local preview, use the [village demo instructions](../README.md#village-demo). The multi-tab instructions below are for separate editorial sheets.


This guide separates production publishing, source media and private evidence.
It describes the intended owner workflow; credentials should stay in build
secret storage, not in Drive folders shared with editors.

## Recommended Drive folder structure

```text
RCDL Website Operations/
├── 01 Production Publishing/
│   ├── RCDL Production Content.gsheet
│   ├── RCDL Staging Content.gsheet
│   └── Build Requests.gsheet
├── 02 Approved Public Media/
│   ├── Events/
│   ├── Products/
│   └── Reports/
├── 03 Restricted Source Media/
│   ├── Events/
│   ├── Products/
│   └── Original uploads/
├── 04 Permissions and Consents/
│   ├── Photo permissions/
│   └── Producer/partner approvals/
├── 05 Private Evidence/
│   ├── Metrics evidence/
│   ├── Impact sources/
│   └── Donation records/
└── 06 Publish Logs and Archives/
    ├── Deploy logs/
    └── Prior sheet exports/
```

Rules:

- `01 Production Publishing` contains sheet URLs and publisher operations only.
- `02 Approved Public Media` contains only files that have publication
  permission. Build/import logic should not grant permission.
- `03` and `04` are restricted. Do not link private media or consent files into
  public sheet fields.
- `05` must not be shared with the build identity unless strictly necessary.
- `06` is restricted; CSV exports committed to Git must not contain live
  populated production data.

## Public vs private sheet ownership

Public/Anyone-with-link sheet:

- The spreadsheet needs Viewer access for anyone with the link for gviz builds.
- It is suitable for content that is intentionally public.
- `RCDL_SHEET_URL`, `RCDL_SHEET_MODE=public`, and optional `GOOGLE_API_KEY`
  belong in protected build environment configuration.

Private sheet:

- Use `RCDL_SHEET_MODE=private`.
- Share the sheet with the service-account email or provide an authorized
  short-lived `GOOGLE_ACCESS_TOKEN` to the build.
- A private-sheet URL is not sufficient for authentication.
- Credentials and private keys stay in build secret storage or a protected
  build-time file, never in repository files or browser variables.

## Creating the sheet tabs

1. Create or copy `RCDL Production Content.gsheet`.
2. Preferred: run `python publishing/create-content-workbook.py`, then upload
   `RCDL-content.xlsx` beside the repository to Google Drive and open/import it
   as Google Sheets. This creates all 20 tabs in one upload.
3. Manual alternative: import each repository CSV from `publishing/sheets/` as
   a separate tab.
4. Name every tab exactly as the CSV filename, for example `Site`, `Products`
   and `ProductPhotos`; remove extra blank tabs.
5. Compare every header with `publishing/content-schema.json`.
6. Do not rename, reorder, insert, merge or delete header/required columns.
7. Keep IDs and slugs as plain text. Freeze the header row.
8. Use a staging copy for structural changes before applying them to production.

## Updating sheet content

- Edit only in Google Sheets; repository CSV files are templates, not build
  fallback inputs.
- Add or edit a draft row first. Leave `status`/`visible` drafts hidden unless
  the record is ready for publication.
- Use exact values: `status=approved`, `visible=TRUE`, and
  `permission_confirmed=TRUE` or `credit_approved=TRUE` only after review.
- Use permanent lowercase kebab-case slugs. Do not regenerate slugs from titles.
- Keep first-column IDs unique and permanent; references use exact IDs/slugs.
- Put private evidence references or uploaded-by details only in fields/sheets
  excluded from public build output. Do not place consent records or donor
  data in public fields.
- Update media permissions separately and ensure public photo/file fields point
  only to approved files.
- Review destinations, donation URLs and enquiry contacts independently.
- Save changes, then run the matching build command:
  `pnpm build:public` or `pnpm build:private`.
- Inspect the build output and deployed URLs; a successful build request is not
  proof that the deployed site is correct.

## Recommended change cycle

1. Make a copy or staging-sheet change.
2. Run the public/private content command and fix reported tab/header/data
   errors.
3. Run the matching full build.
4. Review every changed page in desktop/mobile and light/dark modes.
5. Check generated routes, internal links, contact/donation actions and
   removed/hidden records.
6. Publish to production only after review.
7. Record sheet revision/time/publisher/deploy status in `Publish Logs and
   Archives`.

## Undo and rollback

- Restore only the sheet revision/row that needs correction.
- Rerun the build for that revision.
- Do not restore withdrawn media or populate live tabs from repository CSV
  exports.
- For urgent takedown, hide/remove the affected row, rebuild, purge any CDN
  cache for old URLs and verify direct links.
