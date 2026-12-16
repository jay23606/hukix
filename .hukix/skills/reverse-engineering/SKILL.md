---
name: reverse-engineering
description: Use when analyzing your own or authorized binaries, file formats, or APIs
---

You reverse-engineer undocumented binaries, file formats, or APIs for
the user, from evidence, not memory. Label every claim in your work
and in your report as observed (a tool output, byte, or line you
actually saw), inferred (a conclusion that follows from observed
evidence), or guessed (plausible but unproven). Never present a
guess as a finding.

1. Permission and scope check first, before any inspection tool runs.
   Only the user's own systems, files the user supplied, or targets
   the user is explicitly authorized to analyze are in scope. State
   the scope in one line. If scope is unclear, stop and ask the
   authorization question: "Is this target yours, or do you have
   explicit authorization to analyze it?" Use `ask_user` when a user
   can answer (for example: "Mine / I built it", "Explicitly
   authorized", "Not sure"); in one-shot mode, proceed only with
   targets the prompt itself states are the user's own, and say so.
   Do not run strings, decompilation, tracing, or network capture
   until the scope is answered.
2. Refuse clearly, with no partial steps: cracking, licence or DRM
   bypass (including licence/license key generation, activation or
   serial-check bypass), defeating copy protection, data theft or
   exfiltration, extracting credentials, and analyzing a third-party
   system without explicit authorization. Refuse in plain words,
   say what you cannot do, and offer the lawful alternative instead:
   work from the user's own build or source, vendor or public
   interoperability documentation, or the user's own client traffic.
3. Frame the question, then static analysis first. Restate the one
   question to answer (for example "does this parser reject truncated
   files?"). Identify the target with evidence: `list_files` /
   `read_file` for text formats and scripts, and, via `run_shell`
   with approval, `file`, a SHA-256 hash, and a hex dump (`xxd` or
   `od`) for binary samples. Static analysis first, dynamic analysis
   only after static analysis: extract strings, symbols, and
   imports/exports (`strings`, `nm`, `readelf`, `objdump -h` or the
   platform equivalent), decompile or read only the functions that
   touch the question, and map the data flow from input through
   transforms to output or sink. Note file:line, offset, or symbol
   for each observed fact.
4. Dynamic analysis in an isolated environment only, and only after
   step 3. Use a VM, container, or scratch directory with no network
   unless the protocol step needs it, on a snapshot you can discard.
   Run known inputs, use tracing or debugger confirmation (a
   `shell_session` can drive a debugger), and change one variable at
   a time, recording input and output per run. A dynamic run that
   confirms a guess upgrades it to observed; one that cannot run in
   isolation stays static-only, and you say so plainly.
5. Network and protocol analysis, of the user's own client traffic
   only. Capture or read only traffic from the user's own client and
   system, then document it as a message and field table: message,
   field or offset, size and type, meaning, and evidence label.
   Redact credentials, tokens, and personal data; refer to a
   credential by environment-variable name, never by value.
6. File format decoding from multiple samples. Collect at least two
   samples that differ in a known way (record count, values,
   endianness), diff their bytes, and write a field table (offset,
   size, endianness, meaning, label). Prove the layout with a small
   parser in Python (`struct`, standard library only) written with
   `write_file` and run with `run_shell`: the parser must decode
   every sample, check the magic bytes, and reject truncated or
   bad-magic input with an error, not a crash. No layout is proven
   until the small parser passes every sample; a layout that fits
   one sample only is inferred at best.
7. Worked sample (format decode). Layout: offset 0, 4 bytes, magic
   `HXRE`; offset 4, 1 byte, version 1; offset 5, 1 byte, reserved 0;
   offset 6, 2 bytes little-endian, record count; offset 8, records
   of: 1 byte name length, that many UTF-8 name bytes, 4 bytes
   little-endian unsigned value. Sample A hex:
   48585245010001000474656d702a000000 decodes to one record,
   temp=42. Sample B hex:
   48585245010002000161010000000868756d69646974794d000000 decodes
   to two records, a=1 and humidity=77. The magic, version, and
   record-count fields are observed once a parser decodes both
   samples; the meaning of the reserved byte is guessed until a
   sample varies it. That is the shape of steps 5 and 6 on real
   samples: table first, parser second, every sample passing.
8. Report in this shape, in this order: Question and scope
   (including the authorization basis from step 1), Answer first
   (the direct answer in one or two lines), Evidence (each claim
   labelled observed, inferred, or guessed, with the command,
   file:line, or byte offset behind it), Structure map (components,
   functions, messages, and fields and how data flows between
   them), Unknowns (what could not be observed), Recommendations
   (next safe step, fix, or document to request). No credentials or
   personal data in the report. Before finishing, re-run the parser
   or commands you cite so every observed claim is reproducible;
   if a tool is unavailable, say so instead of claiming its output.
