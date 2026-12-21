# RCDL release verification

Use this checklist for public or private sheet builds. A successful build is
necessary but not sufficient for release.

## Sheet extraction

- [ ] `RCDL_SHEET_URL` is the normal Google Sheets URL.
- [ ] Public build uses Anyone-with-link Viewer or an enabled public API fallback.
- [ ] Private build uses the matching access token or service account and the
  service account has spreadsheet access.
- [ ] All 20 tab names exactly match `publishing/content-schema.json`.
- [ ] All header rows exactly match the schema.
- [ ] `pnpm content:public` or `pnpm content:private` completes.
- [ ] `src/generated/content.json` contains only the public snapshot and no
  sheet URL, raw tabs, credentials or private source fields.
- [ ] Exactly one approved/visible `Site` row exists.
- [ ] Duplicate IDs, unsupported booleans/statuses and public reference errors
  fail the build.

## Static build

- [ ] Run `pnpm build:public` or `pnpm build:private`.
- [ ] `astro check` and `astro build` complete without errors.
- [ ] `dist/` contains `/`, `/events/`, `/events/<slug>/`, `/products/`,
  `/products/<slug>/`, `/support/`, `/about/` and `/404.html` as applicable.
- [ ] No Google fetch code or credentials are emitted to browser bundles.
- [ ] Hidden/draft/archived records do not appear in routes or metadata.
- [ ] Removed records disappear after a clean rebuild.

## Data and route checks

- [ ] Site name, village name and motto come from approved `Site` data.
- [ ] Header/footer/navigation come from approved `Navigation` data.
- [ ] Home sections come from approved `Home` data and referenced records exist.
- [ ] Event cards and detail routes match approved `Events` rows.
- [ ] Product cards and detail routes match approved `Products` rows.
- [ ] Need/support actions match approved `Needs` and `Support` rows.
- [ ] About/report/document information matches approved sheets.
- [ ] Permission-confirmed photos only appear where enabled.
- [ ] Producer credit appears only when `credit_approved=TRUE`.
- [ ] Product enquiries are separate from donation actions.

## Frontend

- [ ] Original/light and dark themes are readable and have sufficient contrast.
- [ ] Theme preference persists and the toggle's accessible label/target is correct.
- [ ] Agriculture/island palette remains restrained and does not reduce legibility.
- [ ] SDG 2/13 tiles are identified as alignment/reference cues, not endorsements.
- [ ] Desktop/mobile layouts have no overflow or clipped navigation.
- [ ] Keyboard focus is visible.
- [ ] Core routes and actions work without JavaScript.
- [ ] Dynamic detail 404 behavior is correct.

## Launch

- [ ] Demo/example URLs and records are replaced or explicitly labeled.
- [ ] Drive media permissions and consent are complete.
- [ ] Donation and product enquiry destinations are independently verified.
- [ ] CDN/cache purge and direct-link checks are complete for takedowns.
- [ ] Deploy ID, sheet revision/time, publisher and verification result are logged.
