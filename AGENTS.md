# RCDL project instructions

Read [the website plan](docs/website-plan.md) first. Work on one agreed step at a time. Update that plan in place when a decision changes. Keep the README short and avoid parallel plans, generated exports and temporary directories in Git.

Use [the content schema](publishing/content-schema.json) for exact sheet names, fields and choices. Keep the [workbook](publishing/rcdl-content.xlsx), schema and plan aligned. Home slots control featured stories. The event archive stays chronological.

Treat sheet data as untrusted. Fetch Google content only at build time. Keep credentials and private data out of source and public assets. Install [the build request script](publishing/request-build.gs) only in a separate publisher-only spreadsheet. Never deploy without authorization. Distinguish local checks from production verification.
