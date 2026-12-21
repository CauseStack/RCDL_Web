# Development

The repository root is the Astro application. RCDL project files live alongside the
application rather than in a nested template project.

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

Run Astro locally or validate/build the application:

```sh
pnpm dev
pnpm check
pnpm build
```

There is no nested template directory or `--dir` wrapper command.

## Content changes

Production content is maintained in Google Sheets and read only at build time.
Repository CSVs are upload-ready editorial fixtures and local fallback content;
changing or committing them does not update a live sheet.

Create the spreadsheet by uploading/copying the repository CSV tabs, confirm
their headers match `publishing/content-schema.json`, and share it so the build
can read it. Set `RCDL_SHEET_URL` to the normal Google Sheets edit URL and run
`pnpm build`. The normal URL is enough for an “anyone with the link”/published
sheet through Google Sheets’ CSV export. `GOOGLE_API_KEY` is optional for API
key access. Private sheets require an authorized Sheets access setup; a URL
alone cannot authenticate them.

When `RCDL_SHEET_URL` is unset, builds use `publishing/sheets/`. When it is set,
the build does not silently fall back to repository CSVs: a sheet/read failure
fails the build and preserves the previous deployment in normal hosting workflows.

When changing a sheet contract:

1. Update `publishing/content-schema.json`.
2. Update every affected CSV in `publishing/sheets/`.
3. Update the relevant plan and setup guidance.
4. Validate headers and values against the schema.
5. Run `pnpm test`.

Do not commit populated exports, credentials, private source media or deployment
secrets. Keep product enquiries separate from donations and verify catalog behavior
with the RCDL test suite.
