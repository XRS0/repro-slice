# A spreadsheet changes after a locale switch

**Report** · A Node application formats a price before sending it to an importer that uses Number. A value of 12.5 is rejected in a German locale. The original Node and ICU versions are unknown.

## Proposed issue

**A localized decimal string reaches a numeric import boundary**

Reproduction candidate, unverified. Use the same Node runtime for each case. Save this synthetic example as `decimal.mjs`.

```js
const locale = process.argv[2]
const formatter = new Intl.NumberFormat(locale, { useGrouping: false })
const display = formatter.format(12.5)
const parsed = Number(display)
console.log({ display, accepted: Number.isFinite(parsed) })
```

```sh
node decimal.mjs de-DE
node decimal.mjs en-US
```

**Expected** · A numeric price should survive the export and import.

**Reported** · The application rejects a German-formatted price. The supplied importer converts the formatted string using Number.

**Prediction** · When both locales are supported, only the locale argument changes. A decimal comma may produce a non-finite result, while a decimal point should parse. If both succeed, check which locales are available and restore the original formatter options. If both fail, inspect shared input normalization.

This example isolates the conversion. It cannot establish how the original export transports values, which runtime the reporter used or which component owns the parsing contract.
