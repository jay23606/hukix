# Getting started: one prompt to a working site

This walkthrough takes a model key (or a local model) and one prompt to a
built, scanned website. Every command here is one this README already
documents; the page just puts them in the order a first run needs.

## 1. Check the setup before the first prompt

```bash
hukix doctor
```

`doctor` runs the same checkup as `/doctor` inside a session: the config
file, the provider credential, the endpoint, the MCP servers and the
scanner. A red line names the fix. The two you are most likely to see on
a fresh install are a missing key and a missing scanner; both are covered
in [troubleshooting.md](troubleshooting.md).

## 2. Pick a model

Any one of these is enough:

```bash
export ANTHROPIC_API_KEY=...      # Anthropic, default model claude-sonnet-4-5
export OPENAI_API_KEY=...         # OpenAI, default model gpt-4.1
ollama pull qwen2.5-coder         # or no key at all
```

With a local runtime, name the preset: `hukix --provider ollama`
(`lmstudio`, `llamacpp`, `vllm` work the same way, each with its own
port). The full list, with keys and default models, is in
[providers.md](providers.md).

## 3. Give the first prompt

Work in an empty directory, or in a project that already has a
`package.json` and a framework; Hukix reads the scaffold instead of
replacing it.

```bash
mkdir bakery-site && cd bakery-site
hukix "build a landing page for a bakery with the hours and a contact form"
```

A one-shot run plans, picks a scaffold, writes files, runs the build,
fixes its own errors, then scans the result. The transcript prints each
step as it happens. The exit code says how the run ended: `0` completed,
`1` provider error, `2` usage or config error, `3` a cap was reached,
`130` interrupted.

## 4. Read the plan before the files

To see what it would do without writing anything, use plan mode:

```bash
hukix --plan "redesign the checkout flow"
```

Plan mode is read-only. For a run that only reads and explains code, name
the tools instead: `hukix --allowed-tools read_file,grep,list_files "explain the auth flow"`.

## 5. Check the build and the scan

A one-shot run already does both. To repeat them on your own:

```bash
npm run build          # or the scaffold's own build command
hukix doctor           # scanner state, endpoint, credential
```

Inside a session, `/scan` runs the Loophalt scan on the current tree, and
`/undo` rolls back the last file change from the checkpoint Hukix took
before it wrote.

## 6. Keep the session

```bash
hukix --resume my-session     # continue a saved session
hukix --output-format json "..."   # one JSON object at exit, for a script
```

Inside a session `/sessions` lists what is saved and `/save` names the
current one. `--output-format stream-json` prints NDJSON events as they
happen, which is what a wrapper around a headless run wants. The shapes
are in [cli-reference.md](cli-reference.md).

## 7. When the result is wrong

- The page builds but looks wrong: ask for the change in the same
  session, so the earlier plan stays in context: `hukix --resume <name>`.
- The model answers nothing: the runtime is not running or the base URL
  is wrong. See [troubleshooting.md](troubleshooting.md).
- Hukix writes outside the project: run with `--plan` first, and check
  the diff before you continue. The session transcript names every file
  it writes.
# Getting-started guide
Your first website with Hukix, from prompt to live in minutes.
## 1. Install
git clone https://github.com/loophalt/hukix
cd hukix
pip install .
Optionally install the Loophalt security scanner:
pip install loophalt
## 2. Configure a model
Hukix requires a model provider key. Pick one:
**Anthropic (default):** Get a key at <https://console.anthropic.com> and export it:
export ANTHROPIC_API_KEY=...
hukix
**OpenAI:** Get a key at <https://platform.openai.com> and export it:
export OPENAI_API_KEY=...
hukix
**No key — local model:** Pull a coding model via Ollama and run with the local preset:
ollama pull qwen2.5-coder
hukix --provider ollama
See [docs/providers.md](docs/providers.md) for all provider setup guides.
## 3. Build your first website
Run a one-shot prompt — Hukix will plan, scaffold, write the files, run the build, scan with Loophalt, and complete an SEO pass:
hukix "build a landing page for a bakery"
Hukix will:
1. **Plan** — create a todo list for the project
2. **Scaffold** — pick a deterministic template (HTML, portfolio, blog, etc.) with SEO-ready pages, unique titles/meta, Open Graph, canonical tags, sitemap.xml and robots.txt
3. **Write + build** — run the real build; if there are errors, Hukix fixes them in a loop
4. **Scan** — Loophalt checks the generated code for 127 security issues; critical/high findings are fed back into the fix loop
5. **SEO pass** — profile the site, build to checklist, audit generated pages (titles, meta, H1, alt text, links, oversized assets)
## 4. View the result
The scaffolded site lives in the current directory. Start a local preview:
python3 -m http.server
Then open <http://localhost:8000> in a browser. The site includes a sidebar navigation with links to **getting-started**, **configuration**, and **FAQ** pages, a sitemap, and a robots.txt.
## 5. Next steps
- Read [docs/configuration.md](docs/configuration.md) to customize your site name and navigation
- Read [docs/cli-reference.md](docs/cli-reference.md) for all available flags and output formats
- Read [docs/providers.md](docs/providers.md) for provider-specific tips and troubleshooting
- Use `hukix --plan "redesign the checkout flow"` for read-only exploration
- Use `hukix --doctor` to check your setup without starting a session
---
*Happy building — one prompt in, a complete, working, SEO-ready website out.*
