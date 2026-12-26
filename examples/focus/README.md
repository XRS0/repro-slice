# Preserve mount order

**Input report** · “On a fresh page, Save reveals an empty required ZIP code field. The field appears but typing goes nowhere. Our validation handler calls focus and then inserts the missing panel. The UI runs in a browser. We have no version information.”

## Proposed issue

**First submit reveals the required ZIP field without moving focus**

Reproduction candidate, unverified. Browser and version unknown. The reduced case uses the browser DOM directly and isolates the order of two calls in a single [index.html](index.html).

Serve the folder locally with Python 3, or open the HTML file directly.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

1. Open `http://127.0.0.1:8000/` in a new tab. Click Save once, then type a digit.
2. Open `http://127.0.0.1:8000/?control` in another new tab. Repeat the first click and keystroke.

**Expected** · The first digit appears in the revealed input.

**Reported** · In the application the field appears but does not receive focus.

**Prediction** · Calling `focusField()` before `mount()` finds no input and prints `ZIP focused: false`. Reversing only these calls should print `ZIP focused: true`. Both paths mount the field after submit. Start each case with a fresh load because a second submit invokes native required-field validation.

The reduced case does not reproduce a framework scheduler. If the original failure depends on asynchronous mounting, carry over that timing before attributing it to the form library. If it survives the reduction, remove the status display and inspect the caret.
