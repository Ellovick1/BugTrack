# BugTrack

BugTrack is a standalone React dashboard for recording and managing software bugs. It ships with eight sample reports and runs entirely in the browser.

## Assessment details

| Field | Value |
| --- | --- |
| Task ID | `CD-S1-FE-001` |
| Assigned reviewer | `` |
| Reviewer GitHub username | `` |
| Deadline and time zone | `` |
| Submission method | `` |
| Private repository | `https://github.com/Ellovick1/BugTrack` |
| Tested commit SHA | `e31de373f160648725eb730ce544bedc522a59c0` |

## Run the app

Install Node.js 22.12 or later and run these commands from the project directory.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite, normally `http://localhost:5173`.

To build and serve the production version locally:

```sh
npm run build
npm run preview
```

The production files are written to `dist/`.

## Use the dashboard

- **Overview.** A fresh browser starts with 8 total, 4 open, 2 in progress, and 2 resolved bugs. Each record shows its ID, title, full description, severity, status, and creation date. The metric cards count all records, including those hidden by filters.
- **Report a bug.** Enter a title of 1–100 characters, a description of 1–500 characters, and a severity of Low, Medium, or High. The app trims surrounding whitespace and assigns an ID, creation timestamp, and Open status.
- **Edit a bug.** Use the pencil button to change the title, description, severity, or status. The original ID and creation timestamp are preserved.
- **Delete a bug.** Use the trash button and confirm the named record in the dialog. The dialog initially focuses Cancel. Escape closes the dialog.
- **Find bugs.** Search the title and combine the search with the severity and status menus. Search ignores letter case. Clear filters restores the full list.

## Project structure

| File | Role |
| --- | --- |
| `bugtrack-starter-data.json` | Eight initial sample records provided in the brief |
| `src/App.jsx` | Dashboard, metrics, filters, records, and storage updates |
| `src/BugDialog.jsx` | Report and edit form, validation feedback, and delete confirmation |
| `src/bugs.js` | Validation, ID assignment, reporting metrics, and filter logic |
| `src/styles.css` | Responsive layout, controls, and focus styles |
| `tests/` | Automated data rules and Chromium user flows |

The dashboard reads the `bugtrack:v1` localStorage key on startup. A missing key loads the sample records. Every successful update saves both the records and the next available ID in one entry, so deleting every bug preserves the empty list and IDs keep advancing. Creation timestamps are stored as ISO strings and displayed as UTC dates.

Storage belongs to the current browser profile and site address. Use the same address and profile to see your previous records. The app has no account or server-side synchronization. If browser storage rejects a write, the dialog shows an error and the change remains unsaved.

## Run the tests

```sh
npm test
npx playwright install chromium
npm run test:browser
```

On Linux, use `npx playwright install --with-deps chromium` if browser system dependencies are missing. You can also set `CHROMIUM_PATH` to an existing compatible executable. The browser suite builds the app and serves the production output locally. See [TEST-EVIDENCE.md](TEST-EVIDENCE.md) for the results and what each check covered.

## AI declaration

ChatGPT was used to, run tests, and draft this documentation. The independent `PLAN.md` and the live review are my own work under the assessment rules.
