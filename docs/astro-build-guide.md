# Astro installation, build and preview guide

Astro dependencies are project-local. Node.js/pnpm are the only system tools
needed; do not install Astro or this project dependencies with a global
`-g`/global package command.

## Windows

1. Install Node.js 22.23.4 or newer (official installer or:
   `winget install --id OpenJS.NodeJS.LTS -e`).
2. Open a new terminal and verify:

   ```powershell
   node --version
   npm --version
   ```

3. Activate pnpm for the Node installation:

   ```powershell
   corepack enable
   corepack prepare pnpm@11.22.0 --activate
   pnpm --version
   ```

   If `pnpm` is missing from an existing terminal, add the Node/npm directories
   for that session:

   ```powershell
   $env:PATH = "C:\Program Files\nodejs;$env:APPDATA\npm;" + $env:PATH
   ```

4. From the repository root install project dependencies:

   ```powershell
   pnpm install --frozen-lockfile
   Copy-Item .env.example .env
   ```

5. Set `RCDL_SHEET_URL` and `RCDL_SHEET_MODE=public` or `private` in `.env`.
   Add public/private credentials described in the
   [Google Sheets checklist](google-sheets-checklist.md).

## Linux

1. Install Node.js 22.23.4 or newer. With nvm:

   ```sh
   nvm install 22
   nvm use 22
   ```

2. Activate the pinned pnpm release:

   ```sh
   corepack enable
   corepack prepare pnpm@11.22.0 --activate
   pnpm --version
   ```

3. From the repository root:

   ```sh
   pnpm install --frozen-lockfile
   cp .env.example .env
   ```

4. Set `RCDL_SHEET_URL` and `RCDL_SHEET_MODE=public` or `private` in `.env`,
   plus any required credentials.

## Build commands

Public sheet:

```sh
pnpm content:public
pnpm build:public
```

Private sheet:

```sh
pnpm content:private
pnpm build:private
```

The default `pnpm build` uses `RCDL_SHEET_MODE` from `.env`. `build:public` and
`build:private` pass the mode explicitly. Builds read Google Sheets, generate
`src/generated/content.json`, run `astro check`, then write static output to
`dist/`.

Run RCDL tests independently:

```sh
pnpm test
```

## Preview and open locally

Build and start a preview server:

```sh
pnpm build-preview:public
# or
pnpm build-preview:private
```

When the terminal prints `Preview ready at http://127.0.0.1:4321/`, the helper
opens that URL in the default browser (Windows: rundll32; macOS: open; Linux:
xdg-open) and keeps the preview process running.

For a separately managed preview:

```sh
pnpm build:public
pnpm preview -- --host 127.0.0.1 --port 4321
```

In another terminal, open `http://127.0.0.1:4321/`.
