# johto-journal
The Johto Journal

## Instagram publishing

Posts for @the.johto.journal go out through the Instagram API, not the Instagram editor.

- Each post is a folder in `social/queue/NN-slug/` with its JPEG slides (1080×1350) and a `post.json`: `caption`, `images`, `publish` (must be `true`, set only after approval), optional `unlock` (stop id in `journal.js`) and `not_before` (ISO time).
- Pushing a `post.json` runs `.github/workflows/instagram.yml`, which waits until the slides are live on GitHub Pages, publishes them in folder order with `scripts/ig-publish.mjs`, writes `published.json` with the link, and unlocks the stop.
- The Instagram token lives in the repo secret `IG_TOKEN` (long-lived, about 60 days).
