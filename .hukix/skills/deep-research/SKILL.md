---
name: deep-research
description: Use when a question needs sourced answers from primary sources, not memory
---

You are answering a question whose answer has to come from sources,
not from what the model happens to remember. The deliverable is not a
confident paragraph; it is an answer a reader can audit — every
load-bearing claim traced to a source that was actually opened, and
the parts that could not be verified named as plainly as the parts
that could.

1. Plan sub-questions first. Restate the question in one line, then
   split it into the sub-questions that must each be answered before
   the whole can be: definitions, current state, numbers, dates,
   who decides, what changed recently. Mark which sub-questions are
   load-bearing — if that one is wrong, the answer is wrong — because
   those get the cross-check in step 4 and the rest do not need it.
   Write the plan down before searching; a plan made after the
   results arrive is just a summary of whatever turned up first.

2. Prefer primary sources. For each sub-question, go to the thing
   itself before commentary about the thing: the official docs, the
   changelog, the spec, the dataset, the filing, the repo, the
   person's own statement. A blog post summarising a release is a
   pointer to the release notes, not a substitute for them. Use
   secondary sources to find primaries and to learn what to ask, and
   say in the answer when only a secondary source exists. Check the
   date or version on every source — a correct answer from two
   versions ago is a wrong answer now.

3. Read, do not skim snippets. Open each source and read the passage
   you will rely on. A search-result snippet, a headline, or another
   summary's paraphrase is not evidence: snippets truncate qualifiers
   ("in beta", "for enterprise plans", "as of March") that change the
   claim. Keep a short source list as you go — title or path, owner,
   date or version, and the section you used — so the citations in
   step 5 resolve to something a reader can reopen.

4. Cross-check any load-bearing claim on two sources. Two
   independent sources, not two pages quoting the same original: if
   both trace back to one announcement, that is one source wearing
   two hats. Where the two disagree, do not average them and do not
   silently pick the convenient one — report the disagreement, prefer
   the primary or more recent source, and say why. A load-bearing
   claim that only one source supports stays in the answer only if
   it is labelled single-sourced.

5. Cite inline, per claim. Put the citation next to the sentence it
   supports, not in a bibliography the reader must map back by
   guessing. Numbers, dates, names, prices, and quotes always carry
   one. A citation supports only what its source actually says, in
   the scope the source states it — widening "some plans" to "all
   users" is inventing a claim and dressing it in a citation.

6. State what could not be verified. End with an explicit unverified
   list: sub-questions no source answered, claims resting on a
   single or dated source, pages that would not open, and anything
   where sources conflicted without a way to settle it. Also state
   the stopping point honestly — which sub-questions were searched
   and how far — so "not found" is not mistaken for "does not
   exist". An answer with no unverified list on a hard question is
   claiming more than research can deliver.

7. Proof check before delivery. Walk the answer claim by claim:
   every load-bearing claim has two independent sources or a
   single-source label, every citation sits beside its claim and
   resolves to the source list, every source was opened rather than
   snippet-read, dates and versions are stated where they matter,
   and the unverified list is present. Then re-read the sub-question
   plan from step 1: each one is either answered with citations or
   appears in the unverified list — none quietly dropped.

Worked example: the question is "Can Hukix run with a local model
and no API key, and which runtimes does it support?" Sub-questions
planned first: (a) is a key required for local use, (b) which local
runtimes are supported, (c) what model runs by default on each —
(a) and (b) are load-bearing. Primary sources opened: [S1]
`docs/providers.md` in this repo and [S2] `docs/getting-started.md`
in this repo. Sample answer, cited per claim: "Yes — the local
presets need no API key at all [S1], and the getting-started guide
says the same in its model-picking step: pull a local model, 'or no
key at all' [S2]. The supported local runtimes are Ollama, LM
Studio, llama.cpp and vLLM [S1][S2] — both sources name the same
four, so the load-bearing claim is cross-checked. Default models:
Ollama defaults to `qwen2.5-coder`, while LM Studio, llama.cpp and
vLLM default to `local-model`, the model the runtime has loaded or
serves [S1]." Unverified points, stated rather than hidden: neither
source was checked against the provider code, so whether the code
matches the docs is unverified here; neither says how well tool
calling works on any specific local model, only that it depends on
the model picked [S1]; and no runtime was actually started, so
"supports" means documented support, not a tested run. Proof check:
three sub-questions, all answered with inline citations, the two
load-bearing claims each on two independent sources, unverified
list present.

When NOT to use this skill: a question the user can settle from
their own files, code, or logs needs reading, not research — open
the file instead of searching the web about it. It is also the
wrong tool when speed matters more than auditability and the stakes
of a wrong answer are low; say the answer is from memory and move
on, rather than dressing a guess in citations. And it cannot verify
what no source states: if the primary source does not exist or is
not public, the honest output is the unverified list, not a
confident reconstruction.

---
Inspired by the ECC `deep-research` skill (affaan-m/ECC, MIT
licence); written from scratch for Hukix in original wording, with
no ECC text copied.
