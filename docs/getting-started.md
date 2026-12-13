# Getting-started guide

Your first website with Hukix, from prompt to live in minutes.

## 1. Install

```bash
git clone https://github.com/loophalt/hukix
cd hukix
pip install .
```

Optionally install the Loophalt security scanner:

```bash
pip install loophalt
```

## 2. Configure a model

Hukix requires a model provider key. Pick one:

**Anthropic (default):** Get a key at <https://console.anthropic.com> and export it:

```bash
export ANTHROPIC_API_KEY=...
hukix
```

**OpenAI:** Get a key at <https://platform.openai.com> and export it:

```bash
export OPENAI_API_KEY=...
hukix
```

**No key — local model:** Pull a coding model via Ollama and run with the local preset:

```bash
ollama pull qwen2.5-coder
hukix --provider ollama
```

See [docs/providers.md](docs/providers.md) for all provider setup guides.

## 3. Build your first website

Run a one-shot prompt — Hukix will plan, scaffold, write the files, run the build, scan with Loophalt, and complete an SEO pass:

```bash
hukix "build a landing page for a bakery"
```

Hukix will:

1. **Plan** — create a todo list for the project
2. **Scaffold** — pick a deterministic template (HTML, portfolio, blog, etc.) with SEO-ready pages, unique titles/meta, Open Graph, canonical tags, sitemap.xml and robots.txt
3. **Write + build** — run the real build; if there are errors, Hukix fixes them in a loop
4. **Scan** — Loophalt checks the generated code for 127 security issues; critical/high findings are fed back into the fix loop
5. **SEO pass** — profile the site, build to checklist, audit generated pages (titles, meta, H1, alt text, links, oversized assets)

## 4. View the result

The scaffolded site lives in the current directory. Start a local preview:

```bash
python3 -m http.server
```

Then open <http://localhost:8000> in a browser. The site includes a sidebar navigation with links to **getting-started**, **configuration**, and **FAQ** pages, a sitemap, and a robots.txt.

## 5. Next steps

- Read [docs/configuration.md](docs/configuration.md) to customize your site name and navigation
- Read [docs/cli-reference.md](docs/cli-reference.md) for all available flags and output formats
- Read [docs/providers.md](docs/providers.md) for provider-specific tips and troubleshooting
- Use `hukix --plan "redesign the checkout flow"` for read-only exploration
- Use `hukix --doctor` to check your setup without starting a session

---

*Happy building — one prompt in, a complete, working, SEO-ready website out.*