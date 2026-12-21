# RCDL website for Ravi Chettu Dibba Lanka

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

The interface uses a light “Original” theme and an accessible dark theme, with agriculture/island-inspired greens, sand and water tones. Footer SDG tiles reference Goals 2 (Zero Hunger) and 13 (Climate Action) as alignment cues, not endorsements.

Follow the [Google Sheets setup](docs/website-plan.md#one-time-setup) before entering content. Use the repository CSV tabs to create/import the Google spreadsheet and set `RCDL_SHEET_URL` to the normal spreadsheet URL.

- Public/Anyone-with-link: share Viewer and run `pnpm build:public`.
- Private: authorize/share with a service account or access token and run `pnpm build:private`.
- Default `pnpm build`/`pnpm dev` use `RCDL_SHEET_MODE` from `.env` (public when not set).

The build reads every tab directly from Google and generates `src/generated/content.json`; it does not read Google in the browser or fall back to repository CSV files. The [build request script](publishing/request-build.gs) belongs only in a separate publisher-only spreadsheet. Keep live data, original media and credentials outside Git.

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
