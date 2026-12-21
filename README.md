# RCDL website for Ravi Chettu Dibba Lanka

> Together we grow. Together we give.

The website will showcase village farm products and document the nonprofit’s events, donations and impact. Product enquiries and donations follow separate paths.

## Start here

- [Website plan](docs/website-plan.md) - decisions, page design, architecture and publishing workflow.
- [Development guide](docs/development.md) - repository layout and local commands.
- [Content schema](publishing/content-schema.json) - sheet names, fields and choices.
- [Sheet templates](publishing/sheets/) - one CSV for each private spreadsheet tab.
- [Supplied logo](assets/rcdl_logo.jpeg).
- [Botly template README](TEMPLATE-README.md), [license](LICENSES.md) and [photo credits](PHOTO-CREDITS.md).

The repository root is the Astro application. Run RCDL tests with `pnpm test` and Astro commands such as `pnpm dev`, `pnpm check` and `pnpm build` from the repository root.

Follow the [Google Sheets setup](docs/website-plan.md#one-time-setup) before entering content. Upload/copy the CSV tabs, share the sheet for build-time read access, set `RCDL_SHEET_URL` to the spreadsheet URL, and run `pnpm build`. The build reads every tab and generates `src/generated/content.json`; it does not read Google in the browser. If `RCDL_SHEET_URL` is unset, local `publishing/sheets/` CSV fixtures are used. The [build request script](publishing/request-build.gs) belongs only in a separate publisher-only spreadsheet. Keep live data, original media and credentials outside Git.
