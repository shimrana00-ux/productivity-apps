# Three practical web applications

Built by Shimran Alam as independent, browser-based projects.

**[Browse the app directory](./index.html)**

## Projects

- [ApplyTrack](./applytrack/) — job application tracker with search, status filters, follow-up dates, CSV export, and local persistence.
- [OpenLedger](./openledger/) — personal budget and transaction ledger with category summaries, CSV import/export, and local persistence.
- [PulseCheck](./pulsecheck/) — endpoint check dashboard with response timing, history, and clear browser CORS limitations.

## Run

Open `index.html` in a modern browser to browse the collection, then open an app. Alternatively, open each app's own `index.html` file or serve this directory with any static web server. No build step or paid service is required.

## Data and privacy

ApplyTrack and OpenLedger store data in the browser's localStorage on the device where they are used. They do not sync between devices and do not connect to banks, employers, or third-party accounts.

PulseCheck performs checks from the browser. Many endpoints block cross-origin browser requests; those checks are shown as blocked/limited rather than incorrectly reported as downtime. Reliable public monitoring requires a server-side checker.

## Status

These are functional starter applications. They are not yet hosted publicly, and no account system, cloud sync, payment processing, or server-side monitoring is included.
