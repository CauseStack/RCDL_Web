# RCDL website

RCDL will use Astro to publish nonprofit event stories, photos, impact figures and ways to help. The planned build reads approved content from private Google Sheets and Drive and publishes static pages to Cloudflare Pages.

## Project files

- [Project knowledge and implementation plan](KNOWLEDGE.md)
- [Instructions for contributors and AI agents](AGENTS.md)
- [Google Sheets template](outputs/01a28d5e/RCDL.xlsx) and [v2 schema](schema.json)
- [Build request script](Publish.gs) for a separate publisher-only spreadsheet

The Astro site and live publishing pipeline still need implementation. Use the v2 workbook for new content. The original Website-plan.md and starter CSV files are retained for historical context.

Keep populated workbooks, private media, credentials and deployment hooks outside the repository.
