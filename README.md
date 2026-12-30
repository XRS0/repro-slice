[![repro-slice — A robotic arm extracts a thin sample from a crystal in orbit](assets/cover.webp)](https://xrs0.github.io/repro-slice/)

<h3 align="center">Turn a private bug report into a small example.</h3>

<p align="center"><strong><a href="https://xrs0.github.io/repro-slice/">Build a prompt</a></strong> &nbsp; · &nbsp; <a href="https://github.com/XRS0/repro-slice/releases/download/v0.2.0/repro-slice.html">Offline HTML</a> &nbsp; · &nbsp; <a href="#install">Install</a> &nbsp; · &nbsp; <a href="skills/repro-slice/SKILL.md">Skill guide</a> &nbsp; · &nbsp; <a href="examples/locale.md">Worked case</a> &nbsp; · &nbsp; <a href="https://github.com/XRS0/repro-slice/releases/tag/v0.2.0">v0.2.0</a></p>

Give an agent the symptom and a short code excerpt. Get a reproduction candidate with synthetic inputs, a one-change control and a draft issue for the maintainer.

[![The builder prepares a comparison for a JSON import, focus timing and locale-specific number parsing.](assets/preview.gif)](https://xrs0.github.io/repro-slice/)

Choose **Locale** in the [prompt builder](https://xrs0.github.io/repro-slice/). Keep the same runtime and price, then vary only the locale passed to the formatter. [Read the worked example](examples/locale.md).

Edit the fields and copy the prompt or save a Markdown file. Select **Include skill instructions** to use it in a fresh chat. The [builder](playground/) runs locally and makes no model calls.

<details>
<summary>A trigger and a one-change control</summary>

![Quoted and unquoted JSON values compared in two small candidate cases](assets/example.svg)

</details>

## Try it

> Use repro-slice on the report below. Preserve the slash in the column name and the input order. Give me a small example and a control where only one thing changes. Keep everything in your answer.

The [JSONL example](examples/jsonl/) keeps the key intact while changing the type of a single value. In the [form example](examples/focus/), both pages reveal the same field after submit. They differ only in when the handler tries to focus it.

## What you get

- A short issue title, file layout and commands a maintainer can follow.
- Synthetic inputs that preserve the suspected trigger and a one-change control.
- Separate descriptions of the reported symptom, expected behavior and predicted results of the reduced case.
- One more reduction to try if the problem persists.

Use this for “Can you turn the failing import into an example I can share?” or “Can you reduce this form without losing the timing problem?” Use a separate workflow to diagnose production, deploy a fix or file the issue.

The skill drafts candidates without running the supplied code. It labels unconfirmed results and keeps changes outside the source application. Review all snippets for identifying information before sending them to a model or posting them publicly.

## Field guide

Reduce a data error, a mount-order problem or a locale-dependent conversion. Each candidate keeps a comparison case and labels predicted results.

- [Worked case](examples/locale.md) · [Decision rules](skills/repro-slice/references/decisions.md) · [Output worksheet](skills/repro-slice/assets/worksheet.md)
- [Review the skill with 5 cases](evals/README.md) covering both intended and unrelated requests.

## Install

Download the [v0.2.0 skill ZIP](https://github.com/XRS0/repro-slice/releases/download/v0.2.0/repro-slice-0.2.0.zip) and extract the folder into the skills directory supported by your agent. From a checkout, copy [skills/repro-slice/](skills/repro-slice/) instead. Keep the references and assets beside `SKILL.md`.

With the [Skills CLI](https://github.com/vercel-labs/skills), you can also run

```sh
npx skills add XRS0/repro-slice --skill repro-slice
```

The skill is plain Markdown. It needs no scripts, credentials or network calls of its own. You can also open `SKILL.md` and provide its instructions directly to a model.

[Agent Skills format](https://agentskills.io/specification) · [MIT license](LICENSE)
