---
name: api-connector-builder
description: Build an API connector or provider matching the repo's existing integration pattern when adding an integration
---

You add a new API connector or provider to a repo. Match the host
repo's existing integration pattern exactly: layout, config schema,
auth model, error handling, retry and pagination conventions,
registration wiring and test style. Do not invent a second
architecture, and do not start from vendor docs alone: existing
in-repo connectors come first. If the repo already has two patterns,
follow the newer one and say why. Hukix itself is zero-dependency
Python 3.10+ standard library only; in another project follow that
project's stack, manifests and lockfiles instead of forcing Python.

1. Learn the house style. Inspect at least two existing
   connectors, providers or API clients (with `list_files` and
   `grep`, for example) and map them before writing anything:
   file layout, abstraction boundaries, config model, auth,
   retry/pagination conventions, registry hooks, test fixtures
   and naming. In the Hukix repo itself the reference patterns
   are the provider branches in `make_provider` in `hukix.py`,
   the MCP client (`mcp_servers` in `.hukix.json`, project
   `.mcp.json`, tools appearing as `mcp__<server>__<tool>`), the
   built-in tools (`TOOL_SPECS`, `tool_<name>` functions and
   `TOOL_FUNCS`), and plugin bundles (`.hukix/plugins/` with a
   `plugin.json` manifest plus `commands/`, `agents/`, `skills/`
   and `hooks/` folders).
2. Pick the Hukix surface and narrow it. Decide which surface
   the job actually is: a model provider inside Hukix, an
   external API reached through an MCP server, connector code
   inside the target project, a new built-in tool the agent
   calls, or a plugin bundle shipping one of those. Then define
   only what the repo needs: auth flow, key entities, core
   read/write operations, pagination and rate limits, and the
   webhook or polling model. Do not build a generic HTTP client
   and stop there; registration, tests and docs are part of
   the surface when the repo expects them.
3. Build in repo-native layers: config/schema, client/transport,
   mapping, connector or provider entrypoint, registration,
   tests. Concretely in Hukix: a new model provider is one
   branch in `make_provider` (reuse `OpenAIProvider` and set
   `.name` when the host is OpenAI-compatible, or add an entry
   to `LOCAL_PROVIDER_PRESETS` when no key is needed), plus the
   name in `CONFIG_PROVIDERS` (so `--provider`, the
   `.hukix.json` `provider` key and config validation accept
   it), its key variable in `PROVIDER_KEY_ENVS` (so `/doctor`
   reports it), and a section in `docs/providers.md`. An MCP
   connector is a server entry in `.mcp.json` or
   `mcp_servers`, checked with `hukix config validate`; a
   new built-in tool is a `TOOL_SPECS` entry, a `tool_<name>`
   function registered in `TOOL_FUNCS`, classified in
   `READ_ONLY_TOOLS` or `WRITE_TOOLS` so plan mode and the
   read-only sub-agents treat it correctly, and a row in the
   README Tools table (the selftest checks that table against
   the specs in code); a distributable bundle is a plugin
   folder checked with `hukix plugins validate <folder>`.
4. Make auth, errors and limits explicit. Reference the key
   by environment variable name, never by value, and never put
   a token in code, config committed to the repo, or a skill:
   MCP entries use `$VAR` expansion or an `oauth` block (the
   token lands in `~/.hukix/credentials.json`, never in project
   config), and a missing key fails before any network call
   with an error naming the variable, the way `make_provider`
   raises `ToolError`. Retry only transient failures (429, 5xx,
   network) with backoff that honours `Retry-After`, as
   `_http_json` and `_retry_delay` do; auth and other 4xx
   errors fail at once. Follow the host's pagination idiom
   (cursor, page, or link headers), cap how much one call
   returns, and say when results were truncated.
5. Test and document it the host's way, in the same change.
   Tests are hermetic: no network, no real key, no files
   outside a temp project root. In Hukix that means
   `tests/selftest.py` driving the real entry points
   (`la.make_provider(...)`, `la.run_tool(ctx, ...)`,
   `la.load_skills(root)`) with a scripted or fake transport,
   asserting both the success result and the clear error when
   the key or server is missing; a new provider test follows
   the existing per-provider classes there. Update the docs
   the pattern touches: `docs/providers.md` for a provider,
   `docs/cli-reference.md` and the README Tools table for a
   tool or MCP surface, a `.env.example` entry naming the new
   variables, and the CHANGELOG `Unreleased` section. Then run
   the targeted tests first, then the full suite
   (`python3 -m unittest tests.selftest`), plus
   `hukix config validate` or `hukix plugins validate` when
   the surface is config or a bundle. The finished connector
   should look obvious in the codebase, not imported from a
   different ecosystem.

Adapted from the ECC `api-connector-builder` skill
(affaan-m/ECC, MIT) for Hukix's provider, MCP, tool and plugin
patterns.
