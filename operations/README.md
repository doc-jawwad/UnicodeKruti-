# Private operations tracker

The website's canonical operational tracker is maintained in the private GitHub repository:

**https://github.com/doc-jawwad/UnicodeKruti-Operations**

## Verified connection
- Private child repository exists and is populated.
- Git submodule path: operations/UnicodeKruti-Operations
- Submodule configuration: .gitmodules
- Parent main contains a Git mode 160000 gitlink pinned to the populated child repository's main commit.
- The child repository contains the canonical checkpoint, page queue, page handover, workstreams, dated GSC/live-QA evidence, matched v2.0 rulebooks and searchable keyword workbook extraction.
- Website bootstrap issue: #54 (closed after read-back).

## Privacy and build boundary
This parent website repository is public; the child operations repository is private. Do not copy GSC query exports, keyword research, internal editorial decisions, credentials or operational details into this public directory. Public website visitors cannot fetch the private submodule. The website build must not depend on submodule contents.

## Resume instructions
For project work, open the private child repository and read checkpoint.json first. Follow its one-page-at-a-time rule. Verify live/GSC/GitHub state before acting; update the owning detail record and checkpoint last. Backlink execution remains in the separate canonical private repository at https://github.com/doc-jawwad/Backlink/tree/main/projects/ubnikrutidev.
