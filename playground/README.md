# Local prompt builder

Open `index.html` in your browser. Select a scenario or clear the fields and enter your own. Switching between scenarios preserves your edits until you close or reload the page. Reset restores the selected scenario. Copy the text or download a Markdown file.

The default request assumes your agent has the skill installed. Select **Include skill instructions** to append the core instructions for a chat without the skill. Supply your own source or excerpts where the task requires them. The examples in this repository use synthetic data.

The page has no backend, model calls, storage or remote dependencies. The links to GitHub open separately. For local clipboard access you can serve this directory with `python3 -m http.server 8080 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8080/). Keep the font licenses with the files.
