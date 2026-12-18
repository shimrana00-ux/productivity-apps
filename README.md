# Productivity Apps

A collection of focused, free-to-use browser tools built to reduce everyday busywork.

**Live app directory:** GitHub Pages deployment is being prepared. Once Pages is enabled for this repository, the site will be published from the `apps/` directory.

## Apps

| App | What it does | Data handling |
|---|---|---|
| [ApplyTrack](apps/applytrack/) | Organize job applications, statuses, notes, and follow-ups. | Saved locally in your browser |
| [OpenLedger](apps/openledger/) | Track income, expenses, monthly cash flow, and categories. | Saved locally in your browser |
| [PulseCheck](apps/pulsecheck/) | Manually check HTTP(S) endpoints and review response history. | Saved locally in your browser |

## Run locally

No build step, account, or package installation is required. Open `apps/index.html` in a modern browser, or open an individual app's `index.html` file.

## Privacy and limitations

- ApplyTrack and OpenLedger use browser local storage. Their data does not automatically sync between devices or browsers. Export backups regularly.
- PulseCheck runs manual checks from the browser. CORS and network restrictions can affect results; it is not 24/7 server-side monitoring.
- No bank connection, hosted database, authentication, payment processing, or paid subscription is included.

## Technology

Static HTML, CSS, and JavaScript. No framework or build tooling required.

## Contributing and feedback

Issues and pull requests are welcome. Please include clear reproduction steps for bugs and describe the browser/device involved.

## License

MIT. See [LICENSE](LICENSE) if present.
