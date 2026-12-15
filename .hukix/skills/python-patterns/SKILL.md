---
name: python-patterns
description: Use when writing or reviewing Python code, especially Hukix itself and projects Hukix scaffolds
---

You are writing Python that the next reader — often you, in three
months — can change without fear. Hukix itself is one large Python
file with zero dependencies, and the projects it scaffolds are
Python just as often, so these patterns are the house style: small
explicit structures, resources that clean up after themselves,
paths as objects, and errors that say what actually went wrong.
None of it needs a library; all of it is the standard library used
on purpose.

## When to use it

- Adding or reviewing Python in Hukix (`hukix.py`, `tests/`,
  `scripts/`) or in a Python project Hukix scaffolded.
- A config value, a file handle or an error path is being passed
  around as a loose dict, a bare string or a swallowed exception.
- Reviewing a diff where a default argument, an `except:` clause or
  string-built path looks like it will bite later.

## The patterns

1. Dataclasses for config, not loose dicts. A dict of settings
   fails late: a misspelled key reads back as a silent default, and
   nothing lists the valid keys in one place. A `@dataclass` names
   every field, its type and its default in one block, and a typo
   at construction raises immediately. Use `frozen=True` when the
   config should not change after startup, and `field(default_factory=...)`
   for list or dict fields. Keep plain dicts for data that really
   is open-ended — parsed JSON from a provider, for instance —
   where the keys are not yours to fix.

   Before:

   ```python
   def make_client(cfg):
       timeout = cfg.get("timout", 30)   # typo: silently 30 forever
   ```

   After:

   ```python
   from dataclasses import dataclass

   @dataclass(frozen=True)
   class ClientConfig:
       timeout: float = 30.0
       retries: int = 2

   def make_client(cfg: ClientConfig):
       timeout = cfg.timeout             # typo here fails at once
   ```

2. Context managers for anything that must be closed. Files,
   locks, temporary directories, patched environments in tests:
   whoever opens it should not have to remember to close it on
   every path, including the one where an exception flies through.
   `with` makes the cleanup part of the shape of the code. When
   you write a helper that acquires and releases, make it a
   context manager (`contextlib.contextmanager`) instead of
   returning an object plus a warning in the docstring.

   Before:

   ```python
   path = "README.md"
   f = open(path, encoding="utf-8")
   text = f.read()          # if read() raises, f stays open
   f.close()
   ```

   After:

   ```python
   path = "README.md"
   with open(path, encoding="utf-8") as f:
       text = f.read()      # closed on every path out
   ```

3. `pathlib` over string paths. Joining paths with `+ "/" +` or
   `os.path.join` scattered through the code hides which values
   are paths and which are plain strings, and breaks quietly on
   separators. `Path` values join with `/`, expose `.name`,
   `.suffix`, `.parent` and `.exists()` where you need them, and
   make traversal checks readable: `(root / name).resolve()` and
   a containment test say what string surgery only implies. Convert
   at the boundary — accept `str` from a CLI argument, turn it into
   a `Path` immediately, and pass `Path` from there on.

   Before:

   ```python
   import os
   root, name = "docs", "guide"
   out = root + "/" + name + ".md"
   if os.path.exists(out):
       ...
   ```

   After:

   ```python
   from pathlib import Path

   root, name = "docs", "guide"
   out = Path(root) / f"{name}.md"
   if out.exists():
       ...
   ```

4. Explicit error types, raised with context. A bare
   `raise Exception("bad")` forces every caller to catch the world
   or nothing, and tells the user nothing they can act on. Define
   the few error types the module actually raises (Hukix's own
   `ToolError` is the model: one type the tool layer catches and
   turns into a message the model can react to), raise them with
   the offending value in the message, and chain with
   `raise ... from exc` when translating a lower-level error so
   the original cause survives in the traceback.

   Before:

   ```python
   from pathlib import Path
   path = Path("nope.toml")
   if not path.exists():
       raise Exception("missing")
   ```

   After:

   ```python
   class ConfigError(Exception):
       """The user's config cannot be used as written."""

   from pathlib import Path
   path = Path("nope.toml")
   if not path.exists():
       raise ConfigError(f"config file not found: {path}")
   ```

5. No mutable default arguments. `def add(item, seen=[])` shares
   one list across every call that omits it, so the second caller
   inherits the first caller's leftovers — a bug that passes its
   first test and fails in production. Default to `None` and build
   the empty container inside; the same rule covers dicts and
   sets, and dataclass fields use `field(default_factory=list)`
   for exactly this reason.

   Before:

   ```python
   def collect(name, seen=[]):
       seen.append(name)
       return seen        # grows across calls that omit seen
   ```

   After:

   ```python
   def collect(name, seen=None):
       if seen is None:
           seen = []
       seen.append(name)
       return seen
   ```

6. Never a bare `except:`. It catches `KeyboardInterrupt` and
   `SystemExit` along with real errors, and it swallows the typo
   in your own handler just as happily as the failure you meant to
   handle. Catch the narrowest exception you genuinely expect
   (`OSError` for a file that may not exist, `json.JSONDecodeError`
   for a body that may not parse), keep the handler short, and let
   everything else propagate to where it will be seen. If you
   truly must catch broadly at a boundary — a tool dispatcher, a
   REPL loop — catch `Exception`, log or report what it was, and
   say in a comment why the boundary is there.

   Before:

   ```python
   import json
   text = "{bad json"
   try:
       data = json.loads(text)
   except:
       data = {}          # also hides the bug in the line above
   ```

   After:

   ```python
   import json
   text = "{bad json"
   try:
       data = json.loads(text)
   except json.JSONDecodeError:
       data = {}          # only the expected failure is forgiven
   ```

Worked example: a helper that loads a project's settings file.
First draft takes a dict, builds the path by string, opens without
`with`, and wraps the parse in a bare `except:`. Applying the
patterns in order: the settings become a frozen `Settings`
dataclass with typed fields and defaults; the path becomes
`Path(root) / "settings.json"`; the read moves into a `with`
block; a missing file raises `ConfigError` naming the path, a
malformed one raises `ConfigError` chained `from` the
`JSONDecodeError`; the `tags` parameter that defaulted to `[]`
becomes `None`. Proof check: run the snippets above as-is from the repo root (each
before/after pair executes standalone; the error-type pair
raises on purpose, which is the demonstration), then run the project's
tests — for Hukix, `python3 -m unittest tests.selftest` — and
confirm the suite is green with the new code, plus a quick
deliberate-break pass: rename one dataclass field at a call site
and watch it fail immediately instead of silently defaulting,
which is the behaviour the pattern exists to buy. Finish with
`loophalt_scan` on the changed files, as with any Hukix change.

When NOT to use this skill: it is a style guide for code you are
writing or reviewing, not a licence to refactor working code that
nobody asked you to touch — churn in a stable file costs review
time and risks regressions for no user-visible gain. And where a
project already has its own established conventions that differ
(a framework's config dicts, a codebase-wide `os.path` habit),
match the project; consistency inside one codebase beats importing
Hukix's taste into it.

---
Inspired by the ECC `python-patterns` skill (affaan-m/ECC, MIT);
written from scratch for Hukix, no ECC text copied.
