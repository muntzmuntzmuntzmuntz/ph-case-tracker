# PH Case Tracker

Angular 20 standalone application. Browser-only dashboard with a static dataset.

## Run locally

Use Node.js 24 with npm. Run these commands in the directory containing package.json.

```sh
npm ci
npm start
```

Visit http://localhost:4200.

After the initial install, run only `npm start`. Press Ctrl+C to stop the server.

## Verify a snapshot

Run `npm test` for data validation and regression tests, then `npm run check` for TypeScript.
Tests use the built-in Node.js test runner and native TypeScript support.
Review the expected totals in tests/cases.test.mjs whenever the records change.

## Set the data update date

After reviewing both chambers, run `npm run set-snapshot -- today` (Manila time) or replace `today` with the actual YYYY-MM-DD cutoff. This updates only SNAPSHOT in `src/app/cases.ts`. It does not fetch data. Partial checks should leave the date unchanged. Run tests and rebuild before deploying.

## Build

```sh
npm run build
```

Static assets are generated into `dist/`.

## Update the tracker

The structured data and day calculations live in `src/app/cases.ts`. Update records only after confirming current statuses. Reuse each person's permanent politician ID across records and assign each record its own unique ID. Keep the first confirmed detention date for that record after release. Leave it null when unknown. The dashboard counts current custody by status and calculates elapsed days using the first detention date or the snapshot date.

The final tuple field holds sources with a publisher, URL and optional publishedOn and verifiedOn dates in YYYY-MM-DD format. Supply the preceding by flag explicitly. The table and mobile cards link the publisher under Initiating party. Reuse a reference only for records covered by that report. All bundled data is publicly accessible. No backend is configured.
