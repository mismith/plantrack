# Maintaining Plantrack

- Preserve the existing public UI, Google/email-link login, editing, photos, and thumbnails.
- Use Node from `.nvmrc`. Install with `npm ci` and `npm --prefix functions ci`.
- Build with `npm run build` and `npm --prefix functions run build`; test image migration with `npm --prefix functions test`.
- Shared Firebase project: `firebase-mismith`; Auth tenant: `plantrack-xwp5r`; Realtime Database instance: `mismith`.
- Database root: `/plantrack/users`; Storage bucket: `firebase-mismith.appspot.com`, working files under `plantrack/users/<uid>/attachments`.
- Keep the original per-app database access behavior. Storage requires the matching tenant and owner UID. Never expose archive backups.
- Deploy only this app: `npx -y firebase-tools@latest deploy --project firebase-mismith --config firebase.consolidated.json --only hosting,functions:plantrack`.
- Shared database/Storage rules are managed in the consolidation workspace; do not deploy this repo's original root-level rules to the shared project.
- Three prefixed functions replace the old entry trigger, sync endpoint, and resize extension; see `functions/RESIZE-MIGRATION.txt`.
- Owner sign-in, existing plants/photos, and editing passed; live upload, thumbnail, and activity-feed checks passed. The original Hosting site now uses the shared backend. Keep its source project while the original hostname is needed.
- Do not commit user exports, OAuth secrets, credentials, or data backups. Firebase web configuration is public client configuration.
- `firebase.cutover.json` updates only the original compatibility Hosting site; use it with its explicit source project ID, never for backend deployments.
- GitHub PRs run build/image checks. Main deploys both Hosting URLs with a dedicated, keyless identity restricted to this repository and main-branch push/manual events; functions remain an explicit deployment.

- `build` uses the original Vite compiler. The retired VueDX checker crashes with the supported Node toolchain; its original command remains available as `typecheck:legacy`, outside deployment. CI separately compiles/functions-tests the backend; verify frontend behavior in a browser.
