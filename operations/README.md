# Operations tracker

The operational tracker for this website is intended to live in a **separate private GitHub repository**, connected here as a Git submodule:

`operations/UnicodeKruti-Operations`

This parent website repository is public. Do not put private GSC query exports, internal keyword research, editorial decisions, client/account data, credentials, or detailed operational notes in this directory.

## Tracker bootstrap status

- Private child repository: `doc-jawwad/UnicodeKruti-Operations`
- Visibility: Private
- Intended submodule path: `operations/UnicodeKruti-Operations`
- Status: Awaiting one-time creation of the private child repository
- Prepared starter package: canonical checkpoint, page queue, homepage handover, issue register, technical/measurement/backlink workstreams, dated GSC evidence and source rulebooks

## After the private repository exists

1. Upload the prepared tracker files to the private repository's `main` branch.
2. Add it to this website repository as a Git submodule at `operations/UnicodeKruti-Operations`.
3. Commit `.gitmodules` and the submodule gitlink.
4. Verify the submodule URL and commit pointer from a fresh checkout.
5. Keep detailed records in the private child repository; keep this file as the public pointer only.

The website build must not require submodule contents. The tracker is for project continuity and is not a runtime dependency.

Bootstrap task: [GitHub issue #54](https://github.com/doc-jawwad/UnicodeKruti-/issues/54).
