# BugTrack test evidence

Automated verification ran on 23 December 2026 with Node.js 24.24.0 and headless Chromium 131.0.6778.0. Browser checks ran against the production build. The submission commit SHA is `[TESTED_COMMIT_SHA]`.

| Command | Result |
| --- | --- |
| `npm test` | 6 passed, 0 failed |
| `npm run build` | Production build succeeded |
| `npm run test:browser` | 6 passed, 0 failed, using `CHROMIUM_PATH=/tmp/chromium` in the verification environment |

## Assessment coverage

| Feature | Check and observed result |
| --- | --- |
| F01 · Display and metrics | Chromium displayed eight rows with totals of 8, 4, 2, and 2. The first row’s full description and ISO creation timestamp matched the supplied data. |
| F02 · Create | Chromium rejected blank or over-limit values and a missing severity. It accepted exactly 100 title characters and 500 description characters. The record received ID BUG-009, a valid timestamp, and Open status. A unit test also covered continuing the ID sequence after deletion. |
| F03 · Edit | Chromium updated the title and changed the status to In progress. The record ID and timestamp survived the edit and refresh. Counts changed to 9 total, 4 open, 3 in progress, and 2 resolved. |
| F04 · Delete | Cancelling kept the record. Confirming removed it, and the original counts returned after refresh. |
| F05 · Search and filters | Combining uppercase LOGIN with Medium and Resolved returned only BUG-006. The global metrics were unchanged. Clearing filters restored eight rows, and an unmatched search showed the empty-state message. |
| F06 · Persistence | Browser checks refreshed after creation, editing, and deletion. After all eight records were deleted in a separate test, refresh still showed an empty list and four zero counts. |
| F07 · Responsive layout and keyboard | Chromium reported no horizontal page scrolling at 360px, 768px, and 1280px, including after adding a maximum-length title and description. Enter opened the form, Tab moved from title to description, and Escape closed the delete dialog and restored focus to its trigger. Desktop and mobile layouts were also visually inspected. |

The browser run covers Chromium at the widths above. It does not establish behavior in Safari or Firefox or cover a full screen-reader audit.
