[![Toolmoz — Contrast Matrix](docs/banner.svg)](https://toolmoz.com/tools/contrast-matrix/)

# Contrast Matrix

[![Tests](https://github.com/Toolmoz/contrast-matrix/actions/workflows/test.yml/badge.svg)](https://github.com/Toolmoz/contrast-matrix/actions/workflows/test.yml) [![MIT licence](https://img.shields.io/badge/license-MIT-2852c8)](LICENSE) ![Works offline](https://img.shields.io/badge/browser-offline-166353)

Check every pair of colours in a palette against WCAG text contrast thresholds. Export exact ratios and pass or fail results to CSV.

**[Download ZIP](https://github.com/Toolmoz/contrast-matrix/archive/refs/heads/main.zip)** · [Try the Toolmoz web tool](https://toolmoz.com/tools/contrast-matrix/) · [Report a problem](https://github.com/Toolmoz/contrast-matrix/issues)

## Quick start

Extract the ZIP and open [index.html](index.html) in a modern browser. No server, build step or package installation is required. To self-host, put `index.html`, `core.js`, `app.js` and `style.css` together and keep the [licence](LICENSE) with your copy. The page does not make any network requests to run the tool.

## Check a palette

Paste 2–16 distinct three- or six-digit hex colours. Separate them with commas, spaces or new lines. Choose your text target and export a CSV with one row per unique pair. The visible ratios are rounded to two decimals. Pass and fail use the unrounded value.

| Text size | WCAG AA | WCAG AAA |
| --- | ---: | ---: |
| Normal | 4.5 : 1 | 7 : 1 |
| Large | 3 : 1 | 4.5 : 1 |

Use the [WCAG text size definition](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [enhanced contrast criteria](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html) when choosing a target. A colour-pair result alone cannot establish the accessibility of a page. Only opaque, solid sRGB colours are supported.

## Use in a design system test

```js
const { compare, csv } = require('./core.js')
const result = compare('#162448 #FFFFFF #365BD5', 4.5)
console.log(csv(result))
const textOnWhite = result.pairs.find(p => p.a === '#162448' && p.b === '#FFFFFF')
if (!textOnWhite.pass) process.exitCode = 1
```

The formula converts sRGB channels to linear light, weights them by relative luminance, then divides the lighter luminance plus 0.05 by the darker plus 0.05. Black against white gives 21 : 1.

## Tests and contributions

Run `node --test test.cjs` with Node 22 or 24. GitHub Actions checks both versions and the browser script syntax. For bug reports include the command or browser version, a small reproducible input, the expected output and what happened. Please use synthetic examples instead of personal files.

Code and examples are available under the [MIT licence](LICENSE). Built by [Toolmoz](https://toolmoz.com/) · [All projects](https://github.com/Toolmoz).
