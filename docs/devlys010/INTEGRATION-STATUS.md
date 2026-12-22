# DevLys 010 integration status

Status: EXPERIMENTAL / NOT USER-FACING / NOT PRODUCTION-SUPPORTED

## What this branch contains

- A profile-specific alias wrapper at `src/lib/converter/devlys010-profile.experimental.ts`.
- Eighteen candidate decode fixtures at `tests/devlys010/aliases.experimental.json`.
- A smoke runner at `scripts/test-devlys010-experimental.ts`.

## Explicit limitations

1. The profile is not wired into converter mounts, UI, routing, metadata, analytics, or sitemap.
2. The reverse encoder delegates to the shared KrutiDev canonical encoder and is only a candidate. It has not been proven visually correct in DevLys 010.
3. The 18 fixtures are candidate assertions derived from supplied-font inspection and external mapping research. They have not been run against the full repository engine in this change.
4. Contextual matra and reph cases require whole-word tests and visual rendering.
5. Straight quotes, apostrophes, punctuation, mixed English, digits, nukta, ZWJ/ZWNJ, whitespace, and multiline text remain to be tested.
6. `Üz` is a conflicting alias and must remain under review until a full-word golden fixture confirms its interpretation.
7. No DevLys font file is included in the repository. Redistribution/embedding rights remain unresolved.
8. Existing KrutiDev source files and runtime behaviour must remain unchanged.

## Required next gate

- Run the experimental smoke runner in a full checkout.
- Resolve every candidate fixture failure.
- Add forward and reverse golden fixtures with visual verification using the supplied DevLys font locally.
- Run the complete existing KrutiDev regression suite unchanged.
- Integrate an explicit converter profile through the mount and UI only after the mapping is verified.
- Add the two approved SEO routes only after tool tests pass.
- Run typecheck, lint, production build, browser tests, network/privacy checks, and SEO route checks.

No deployment or merge is authorised by this branch commit.
