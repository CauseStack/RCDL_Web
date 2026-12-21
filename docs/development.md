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

Production content is maintained in Google Sheets. Repository CSVs are templates;
changing or committing repository CSVs does not update a live sheet.

When changing a sheet contract:

1. Update `publishing/content-schema.json`.
2. Update every affected CSV in `publishing/sheets/`.
3. Update the relevant plan and setup guidance.
4. Validate headers and values against the schema.
5. Run `pnpm test`.

Do not commit populated exports, credentials, private source media or deployment
secrets. Keep product enquiries separate from donations and verify catalog behavior
with the RCDL test suite.
