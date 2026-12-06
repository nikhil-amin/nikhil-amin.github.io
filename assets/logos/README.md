# Company logos

Used in the Experience timeline (`.company-mark` in `index.html`).

| File            | Source                                            | Notes                                                               |
| --------------- | ------------------------------------------------- | ------------------------------------------------------------------- |
| `accenture.svg` | `npx @thesvg/cli add accenture`                   | Used as-is (the ">" mark).                                          |
| `tcs.svg`       | `npx @thesvg/cli add tata-consultancy-services`   | `viewBox` cropped to `104 783 686 433` to show only the "tcs" mark. |

If a logo fails to load, the monogram fallback (e.g. "Acn", "TCS") is shown
automatically (`js/modules/logos.js`). Per-logo padding lives in
`css/main.css` (`.company-mark--accenture`, `.company-mark--tcs`).
