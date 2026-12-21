# RCDL website for Ravi Chettu Dibba Lanka

> Together we grow. Together we give.

The website will showcase village farm products and document the nonprofit’s events, donations and impact. Product enquiries and donations follow separate paths.

[Read the website plan](docs/website-plan.md) for the current decision, page design, architecture and publishing workflow. The supplied logo is in [assets](assets/rcdl_logo.jpeg). The [Botly Astro template](botly-1.0.1/) is preserved with its own package and lockfile. Run `pnpm install --frozen-lockfile` and `pnpm run build` inside that directory. Use `node --test` from the repository root for RCDL content tests.

The [CSV files](publishing/sheets/) define one tab each for the private Google spreadsheet. Follow the [setup instructions](docs/website-plan.md#one-time-setup) before entering content. The [schema](publishing/content-schema.json) defines fields and allowed choices. The [build request script](publishing/request-build.gs) belongs in a separate publisher-only spreadsheet.

Keep live data, original media and credentials outside Git.
