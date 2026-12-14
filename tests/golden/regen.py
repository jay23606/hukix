#!/usr/bin/env python3
"""Regenerate the provider golden payloads (issue #73).

The provider layer converts one internal message format into three
dialects (Anthropic, OpenAI-compatible, Gemini) and parses three
streaming dialects back. tests/selftest.py (TestProviderGolden)
compares the live conversions against the committed goldens in
expected.json, so a dialect regression — a thoughtSignature moved
inside functionCall, tool results ungrouped, a usage field renamed —
fails the suite instead of reaching a provider as an HTTP 400.

Fixtures (hand-written, reviewed like code):
  conversations.json  internal-format conversations -> _convert goldens
  streams.json        recorded SSE event lists     -> _parse_stream goldens
  responses.json      recorded non-stream replies  -> chat() goldens

Regenerate after an intentional dialect change:

    python3 tests/golden/regen.py

then review the expected.json diff before committing it — the diff
is the record of what the wire format change actually was.
"""

import hashlib
import json
import sys
import tempfile
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parent.parent.parent))

import hukix as la

GOLDEN_DIR = Path(__file__).resolve().parent


def _load(name):
    return json.loads((GOLDEN_DIR / name).read_text(encoding="utf-8"))


def build_goldens():
    """Run every fixture through the live provider layer.

    Returns the full expected.json structure. TestProviderGolden
    compares this against the committed file; regen.py writes it.
    """
    conv = _load("conversations.json")
    streams = _load("streams.json")
    responses = _load("responses.json")
    system = conv["system"]

    anthropic = la.AnthropicProvider("k", "m")
    openai = la.OpenAIProvider("k", "m")
    gemini = la.GeminiProvider("k", "m")

    convert = {}
    for name in sorted(conv["fixtures"]):
        messages = conv["fixtures"][name]
        convert[name] = {
            "anthropic": anthropic._convert(messages),
            "openai": openai._convert(system, messages),
            "gemini": gemini._convert(messages),
        }

    stream = {}
    parsers = {
        "anthropic_text_and_tool": anthropic,
        "anthropic_truncated_tool": anthropic,
        "openai_tool_chunks": openai,
        "gemini_stream": gemini,
    }
    for name in sorted(streams):
        chunks = []
        result = parsers[name]._parse_stream(streams[name], chunks.append)
        stream[name] = {"result": result, "chunks": chunks}

    chat = {}
    providers = {
        "anthropic_text_and_tool": anthropic,
        "anthropic_malformed_input": anthropic,
        "openai_text_and_tool": openai,
        "openai_bad_arguments": openai,
        "gemini_text_and_tool": gemini,
    }
    for name in sorted(responses):
        with patch.object(la, "_http_json",
                          return_value=responses[name]):
            chat[name] = providers[name].chat(system, [])

    return {"convert": convert, "stream": stream, "chat": chat}


def build_scaffold_goldens():
    """Scaffold every template under a fixed name and hash the files.

    Returns {template: {relative_path: sha256}} for
    scaffold_templates.json (issue #382): any template edit — a file
    added, dropped or changed — shows up as a golden diff.
    """
    manifest = {}
    with tempfile.TemporaryDirectory() as tmp:
        ctx = la.Context(tmp, auto_yes=True,
                         input_fn=lambda prompt="": "y",
                         print_fn=lambda *a: None)
        for name in sorted(la.TEMPLATES):
            out = la.run_tool(ctx, "scaffold_project",
                              {"template": name, "name": "Golden Site",
                               "directory": name})
            if "Scaffolded" not in out:
                raise RuntimeError("scaffold %s failed: %s" % (name, out))
            root = Path(tmp) / name
            manifest[name] = {
                str(page.relative_to(root)): hashlib.sha256(
                    page.read_bytes()).hexdigest()
                for page in sorted(root.rglob("*")) if page.is_file()}
    return manifest


def main():
    scaffold = GOLDEN_DIR / "scaffold_templates.json"
    scaffold.write_text(
        json.dumps(build_scaffold_goldens(), indent=2, sort_keys=True,
                   ensure_ascii=False) + "\n",
        encoding="utf-8")
    print("wrote %s" % scaffold)
    goldens = build_goldens()
    out = GOLDEN_DIR / "expected.json"
    out.write_text(
        json.dumps(goldens, indent=2, sort_keys=True,
                   ensure_ascii=False) + "\n",
        encoding="utf-8")
    print("wrote %s" % out)


if __name__ == "__main__":
    main()
