# Keep the slash in the key

**Input report** · “Our upload screen fails on the second line of a JSONL import in Node 22.14.0. A column has a slash in its name. The first value is numeric and the next looks numeric but is quoted. The adapter infers a type from the first occurrence and throws when it changes. We expected the column to accept both values.”

## Proposed issue

**JSONL import rejects a numeric string after a number under a slash-containing key**

Reproduction candidate, unverified. Synthetic adapter based on the supplied type check. The original uploader and dataset are unavailable.

```text
jsonl/
  import.mjs
  mixed.jsonl
  control.jsonl
```

From this directory, using Node 22.14.0, run each command separately.

```sh
node import.mjs mixed.jsonl
node import.mjs control.jsonl
```

The reporter expected both rows to import. They observed a type error on line two of their original file. The reduced [adapter](import.mjs) compares JavaScript types using the literal property name.

| Case | Second row | Prediction |
| --- | --- | --- |
| [Trigger](mixed.jsonl) | `{"a/b":"2"}` | Type changes from number to string |
| [Control](control.jsonl) | `{"a/b":2}` | Both rows import |

Only the quotation marks change. This pair explores type sensitivity while preserving the slash. It cannot establish whether the slash matters or whether coercion belongs in the adapter. If the error persists, try the same pair with an ordinary key next. The candidate says nothing about upload transport.
