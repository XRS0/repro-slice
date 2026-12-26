![A robotic arm extracts a small crystal sample](assets/cover.webp)

# repro-slice

A maintainer asks for a minimal reproduction. Your application is private. Give an agent the symptom and relevant code, and get a small candidate with synthetic inputs, a control case and a draft issue.

![Quoted and unquoted JSON values compared in two small candidate cases](assets/example.svg)

[Read the skill](skills/repro-slice/SKILL.md) · [JSONL import](examples/jsonl/README.md) · [Focus after submit](examples/focus/README.md) · [Download](https://github.com/XRS0/repro-slice/releases/latest)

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

## Install

Download the [v0.1.0 skill ZIP](https://github.com/XRS0/repro-slice/releases/download/v0.1.0/repro-slice-0.1.0.zip) and extract the folder into the skills directory supported by your agent. From a checkout, copy [skills/repro-slice/](skills/repro-slice/) instead. Keep the directory name and `SKILL.md` together.

With the [Skills CLI](https://github.com/vercel-labs/skills), you can also run

```sh
npx skills add XRS0/repro-slice --skill repro-slice
```

The skill is plain Markdown. It needs no scripts, credentials or network calls of its own. You can also open `SKILL.md` and provide its instructions directly to a model.

[Agent Skills format](https://agentskills.io/specification) · [MIT license](LICENSE)
