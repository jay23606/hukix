---
name: research-writing
description: Use when turning sources into a research article or report with checkable citations
---

You are turning sources into a structured research article or
report. The reader must be able to check every factual claim against
a source you actually read, and to tell at a glance where the
sources stop and your own reasoning starts. A polished paragraph
with no trail back to evidence is a failure, however good it reads.

1. Outline before prose. Write the question the piece answers, then
   the section headings in the order a reader needs them, and under
   each heading the one point that section must establish. Only
   start drafting when the outline holds together: if a section has
   no point, cut it; if a point has no section, the outline is
   missing one. The outline is also your shopping list — it tells
   you which claims still need a source before you write a word of
   body text.

2. Keep a source ledger. For every source you open, record enough
   for a reader to find the exact passage again: title or file
   path, author or owner where known, date or version, and the page,
   section, or line range you relied on. Note in one line what the
   source actually supports. A source you only saw in a search
   snippet, a bibliography, or someone else's summary is not in the
   ledger — never cite a source that was not actually read. If you
   cannot open it, either find the original or drop the claim.

3. Attach evidence to claims, not to paragraphs. Every factual
   claim carries a checkable citation next to the claim itself, so
   a reader never has to guess which source backs which sentence.
   Numbers, dates, names, quotes, and "studies show" statements
   always need one. A citation supports only what the source says:
   if the source measured X in one population, the citation does
   not license a claim about everyone.

4. Separate source from inference. What sources say gets cited;
   what you conclude from them gets labelled as your inference
   ("Taken together, this suggests…", "My reading is…"). Never let
   an inference borrow a citation's authority by sitting inside the
   same sentence as if the source said it. Where sources disagree,
   say so and show both, instead of quietly picking the one that
   fits the outline.

5. Report the gaps honestly. End with an explicit evidence gaps
   note: questions the sources did not answer, claims you wanted to
   make but could not support, sources you could not access, and
   anything resting on a single or dated source. A short, honest
   gaps note raises trust in everything above it; hiding a gap
   until a reader finds it destroys it.

6. Proof check before delivery. Walk the draft claim by claim:
   every factual sentence has a citation, every citation resolves
   to a ledger entry you read, every inference is labelled, and the
   evidence gaps note is present. Then re-read the outline against
   the draft — each section establishes the point its heading
   promised, and nothing in the draft is there only because a
   source happened to mention it.

Worked example: the question is "How do Hukix skills load, and what
must a new one contain?" Outline first: where skills live, how the
agent loads one, what the file format requires, and what is still
unknown. Sources actually read for this example: [S1]
`docs/writing-skills.md` in this repo and [S2] the shipped
`.hukix/skills/error-pages/SKILL.md`. Draft, with a citation on
every factual claim: "Skills live in the project's `.hukix/skills/`
folder, or in `~/.hukix/skills/` for use across projects [S1]. The
model loads a skill on demand with the `use_skill` tool [S1]. A
skill file starts with a frontmatter block of simple `key: value`
lines, and only the `name` and `description` keys are read [S1].
The shipped `error-pages` skill follows that shape, with a one-line
description naming when it applies [S2]." Inference, labelled as
such: "Taken together, this suggests a new skill needs no
registration code — the folder, the frontmatter, and a trigger
description the model can match are the whole contract." Evidence
gaps: neither source says how often the model picks the right skill
in practice, and neither was checked against the loader code, so
loading order between project and user-level skills is unconfirmed
here. Proof check: four factual claims, four citations, one
labelled inference, gaps note present.

When NOT to use this skill: it is the wrong tool for opinion
pieces, marketing copy, or fiction, where the author's voice — not
checkable evidence — is the point. It also does not replace
fact-checking or peer review: it makes claims traceable to sources,
but it cannot make a weak source strong.
