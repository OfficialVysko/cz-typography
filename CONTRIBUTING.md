# Contributing

Thanks for helping with cz-typography.

## Setup

```sh
npm ci
npm run lint
npm test
npm run build
npm run check:dist
```

Use Node 20 (`.nvmrc`). CI runs Node 18, 20 and 22 on every push and pull request to `master`.

## Rules for new typography rules

- A rule may only change a space into a non-breaking space. Nothing else.
- A rule must be idempotent. `tests/invariants.test.js` checks both.
- Add tests for matches, near misses (`5 mužů` must stay) and idempotence.
- Cite the source (usually https://prirucka.ujc.cas.cz/?id=880) in the data file.
- A new default change belongs in `CHANGELOG.md`, with a note when it alters existing output.

## Pull requests

Keep a pull request to one change. Do not touch `package.json` version or tags: releases are cut by the maintainer with a `v*` tag.
