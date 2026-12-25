# RCDL website for Ravi Chettu Dibba Lanka

## One spreadsheet with 20 tabs

Use [the CSV folder](publishing/sheets/) to create one spreadsheet. Each filename without its extension is a separate tab name. Keep row 1 and all columns in order. Import as plain text to preserve IDs, dates and year-only entries. For optional Excel conversion and validation see the [setup checklist](docs/google-sheets-checklist.md).

Set RCDL_SHEET_URL in the local .env file once. Run **pnpm build:public** for public sample data or **pnpm build:private** with credentials for restricted sheets. Run **pnpm preview** after the build. Each build reads all tabs by name, regardless of the selected tab. Public sheets expose even hidden fields to readers.

For offline review only, **pnpm dev:sample** and **pnpm build:sample** read the same 20 CSVs. [Website media](https://drive.google.com/drive/folders/1rVyE1jU-NJWHbS8zXPC055QNKE9nSl_1) includes the event albums. Local review images are excluded from live builds until permission is confirmed and access is available. Do not deploy the sample. Verify all figures, contacts and links before launch.

> Together we grow. Together we give.

The website will showcase village farm products and document the nonprofit’s events, donations and impact. Product enquiries and donations follow separate paths.

## Start here

- [Website plan](docs/website-plan.md) - decisions, page design, architecture and publishing workflow.
- [Development guide](docs/development.md) - repository layout and local commands.
- [Content schema](publishing/content-schema.json) - sheet names, fields and choices.
- [Sheet templates](publishing/sheets/) - one CSV for each Google spreadsheet tab.
- [Supplied logo](assets/rcdl_logo.jpeg).
- [Botly template README](TEMPLATE-README.md), [license](LICENSES.md) and [photo credits](PHOTO-CREDITS.md).

The repository root is the Astro application. Run RCDL tests with `pnpm test` and Astro commands such as `pnpm dev`, `pnpm check` and `pnpm build` from the repository root.

Follow [the Astro build guide](docs/astro-build-guide.md) for Windows/Linux
project-local Node/pnpm installation, dependencies, public/private builds,
preview and opening the finished site.

The interface uses a light “Original” theme and an accessible dark theme, with agriculture/island-inspired greens, sand and water tones. Footer SDG tiles reference Goals 2 (Zero Hunger) and 13 (Climate Action) as alignment cues, not endorsements.

Follow the [Google Sheets setup](docs/website-plan.md#one-time-setup) before entering content. Use the repository CSV tabs to create/import the Google spreadsheet and set `RCDL_SHEET_URL` to the normal spreadsheet URL.

- Public/Anyone-with-link: share Viewer and run `pnpm build:public`.
- Private: authorize/share with a service account or access token and run `pnpm build:private`.
- Default `pnpm build`/`pnpm dev` use `RCDL_SHEET_MODE` from `.env` (public when not set).

The build reads every tab directly from Google and generates `src/generated/content.json`; it does not read Google in the browser or fall back to repository CSV files. Only designated publishers should use the [manual Vercel hook](docs/website-plan.md#manual-vercel-publishing). Keep live data, original media and credentials outside Git.

Use the [Google Sheets build checklist](docs/google-sheets-checklist.md) for tab
names, sharing, URL and token requirements.
For a faster setup, run `python publishing/create-content-workbook.py` to create
one `RCDL-content.xlsx` outside the repository with all 20 tabs, then upload/open
that workbook in Google Sheets instead of uploading 20 CSV files separately
(first run `python -m pip install -r publishing/requirements-excel.txt`).
Use [Google Drive and Sheets operations](docs/google-drive-and-sheets.md) for the
recommended folder layout and ongoing sheet update/rollback process.
Use [release verification](docs/release-verification.md) for the final sheet,
build, route and frontend checks.
