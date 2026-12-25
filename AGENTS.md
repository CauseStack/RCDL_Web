# RCDL project instructions

Read [the website plan](docs/website-plan.md) first. Work on one agreed step at a time. Update that plan in place when a decision changes. Keep the README short and avoid parallel plans, generated exports and temporary directories in Git.

Keep the village name and proposed motto editable in Site.csv. Read them at build time. Use the supplied logo in `assets/rcdl_logo.jpeg`. Astro is the repository root application. Preserve the supplied Botly template's license, credits and template documentation; its README covers the template only. Run Astro commands and RCDL content tests from the repository root. Keep product enquiries separate from donations and exclude product records from impact totals. Verify catalog selection with `node --test`.

Use [the content schema](publishing/content-schema.json) for exact sheet names, fields and choices. Keep the [CSV files](publishing/sheets/), schema and plan aligned. Each schema tab has one UTF-8 CSV named exactly after it. Preserve header order, blank fields and draft visibility. Check every CSV against the schema after changes. Keep editor guidance in the plan and avoid duplicate spreadsheet formats.

Google Sheets holds production content and is the only build-time content source. Use one spreadsheet URL and 20 named tabs. Only explicit sample mode reads the separate CSVs locally. Never concatenate tables or fall back to fixtures when Google fails. Never replace live tabs with repository CSVs or commit populated exports. Set RCDL_SHEET_URL to the Google Sheets URL for builds. Use `pnpm build:public` for Anyone-with-link sheets or `pnpm build:private` for authorized private sheets; default scripts use RCDL_SHEET_MODE. Home slots control featured stories. The event archive stays chronological.

Treat sheet data as untrusted. Fetch Google content only at build time. Keep credentials and private data out of source and public assets. Keep the Vercel hook private to designated publishers. Never add a publishing button, sheet edit trigger or scheduled build. Never deploy without authorization. Distinguish local checks from production verification.
