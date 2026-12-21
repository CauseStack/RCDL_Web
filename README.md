# RCDL website for Ravi Chettu Dibba Lanka

> Together we grow. Together we give.

The website will showcase village farm products and document the nonprofit’s events, donations and impact. Product enquiries and donations follow separate paths.

## Start here

- [Website plan](docs/website-plan.md) - decisions, page design, architecture and publishing workflow.
- [Development guide](docs/development.md) - repository layout and local commands.
- [Content schema](publishing/content-schema.json) - sheet names, fields and choices.
- [Sheet templates](publishing/sheets/) - one CSV for each private spreadsheet tab.
- [Supplied logo](assets/rcdl_logo.jpeg).

The [Botly Astro template](botly-1.0.1/) is preserved with its own package, lockfile, license and credits. Run RCDL tests with `pnpm test` from the repository root. Template commands are available through `pnpm dev` and `pnpm build`.

Follow the [Google Sheets setup](docs/website-plan.md#one-time-setup) before entering content. The [build request script](publishing/request-build.gs) belongs only in a separate publisher-only spreadsheet. Keep live data, original media and credentials outside Git.
