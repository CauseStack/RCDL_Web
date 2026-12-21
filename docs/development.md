# Development

This repository separates RCDL project files from the supplied Astro template.

## Repository map

- `assets/` - approved shared brand assets.
- `botly-1.0.1/` - preserved Botly Astro template, including its license and credits.
- `docs/` - project planning and contributor guidance.
- `publishing/` - content schema, sheet templates and the publisher build-request script.
- `src/` - RCDL build and content-selection code.
- `test/` - RCDL Node.js content tests.

## Prerequisites

- Node.js 22.23.4 or newer.
- pnpm 11.22.0.

## Common commands

Run RCDL tests from the repository root:

```sh
pnpm test
```

Run or build the preserved Astro template:

```sh
pnpm dev
pnpm build
```

The root scripts delegate template commands to `botly-1.0.1/`. Astro dependencies and their lockfile remain in that directory.

Template-only commands can also be run directly:

```sh
cd botly-1.0.1
pnpm install --frozen-lockfile
pnpm run dev
pnpm run build
```

## Content changes

Production content is maintained in Google Sheets. Repository CSVs are templates; changing or committing repository CSVs does not update a live sheet.

When changing a sheet contract:

1. Update `publishing/content-schema.json`.
2. Update every affected CSV in `publishing/sheets/`.
3. Update the relevant plan and setup guidance.
4. Validate headers and values against the schema.
5. Run `pnpm test`.

Do not commit populated exports, credentials, private source media or deployment secrets. Keep product enquiries separate from donations and verify catalog behavior with the RCDL test suite.
