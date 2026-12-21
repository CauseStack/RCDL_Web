# Development

The repository root is the Astro application. RCDL project files live alongside the
application rather than in a nested template project.

The RCDL theme has an “Original” light mode and dark mode. The header toggle stores
the visitor preference locally. The palette uses agricultural greens, sand and water
tones and should remain readable in both modes.

## Repository map

- `assets/` - approved shared brand assets.
- `astro.config.mjs`, `tsconfig.json`, `pnpm-lock.yaml` - root Astro configuration
  and dependencies.
- `public/` - root public assets.
- `src/` - Astro application source plus RCDL content-selection code.
- `docs/` - project planning and contributor guidance.
- `publishing/` - content schema, sheet templates and the publisher build-request script.
- `test/` - RCDL Node.js content tests.
- `TEMPLATE-README.md`, `TEMPLATE-DESIGN.md`, `LICENSES.md`,
  `PHOTO-CREDITS.md` - preserved template documentation and legal/credit records.

## Prerequisites

- Node.js 22.23.4 or newer.
- pnpm 11.22.0.

## Common commands

Run all RCDL tests from the repository root:

```sh
pnpm test
```

Run Astro locally or validate/build the application with the default mode
configured in `.env`:

```sh
pnpm dev
pnpm check
pnpm build
```

For explicit sheet modes, use:

```sh
pnpm content:public   # fetch public/Anyone-with-link tabs
pnpm build:public     # public sheet + Astro check/build
pnpm content:private  # fetch private tabs
pnpm build:private    # private sheet + Astro check/build
```

There is no nested template directory or `--dir` wrapper command.

## Content changes

Production content is maintained in Google Sheets and read only at build time.
Repository CSVs are upload/export templates; they are not build inputs.
Changing or committing them does not update a live sheet.

Create the spreadsheet by importing/exporting the repository CSV tabs and
confirm their headers match `publishing/content-schema.json`. Set
`RCDL_SHEET_URL` to the normal Google Sheets edit URL.

Public mode: share as Anyone with the link: Viewer (or publish for public
reading), set `RCDL_SHEET_MODE=public`, and run `pnpm build:public`. No token
is required for gviz CSV reads; `GOOGLE_API_KEY` is optional API fallback.

Private mode: share the sheet with the service account or provide an authorized
short-lived access token, set `RCDL_SHEET_MODE=private`, and run
`pnpm build:private`. Private builds use `GOOGLE_ACCESS_TOKEN`, or
`GOOGLE_SERVICE_ACCOUNT_JSON` / `GOOGLE_SERVICE_ACCOUNT_FILE`; a URL alone
cannot authenticate a private sheet.

Repository CSV files are never read by the build. When `RCDL_SHEET_URL` is unset
or a tab/read fails, the build fails instead of silently substituting local data.

See [the Google Sheets build checklist](google-sheets-checklist.md) for setup,
sharing and credentials. Public builds use `pnpm build:public` and require
anyone-with-the-link Viewer access (with optional `GOOGLE_API_KEY` fallback).
Private builds use `pnpm build:private` and require `GOOGLE_ACCESS_TOKEN` or
Google service-account JSON/file credentials shared on the spreadsheet.

To create one Google upload instead of 20 CSV imports, install the Excel
requirements and run
`python -m pip install -r publishing/requirements-excel.txt`, then
`python publishing/create-content-workbook.py`. Upload the generated
`RCDL-content.xlsx` beside the repository to Google Sheets.

Use [release verification](release-verification.md) for the final sheet,
generated snapshot, static build and frontend review.

When changing a sheet contract:

1. Update `publishing/content-schema.json`.
2. Update every affected CSV in `publishing/sheets/`.
3. Update the relevant plan and setup guidance.
4. Validate headers and values against the schema.
5. Run `pnpm test`.

Do not commit populated exports, credentials, private source media or deployment
secrets. Keep product enquiries separate from donations and verify catalog behavior
with the RCDL test suite.
