# PulseCheck

A lightweight browser-based endpoint check dashboard.

## Features
- Add and remove HTTP/HTTPS endpoints.
- Run manual checks individually or across all endpoints.
- Record response timing and the latest 30 results per endpoint.
- Export check history as CSV.

## Run
Open `index.html` in a modern browser. No build step required.

## Important limitations
Browser fetch requests are subject to CORS. A blocked request is classified as **Limited**, not as proof that a service is down. Checks are manual and only run while the page is open. Reliable 24/7 monitoring requires a server-side worker, scheduled checks, persistent database, and alert delivery; those are not part of this browser-only version.
