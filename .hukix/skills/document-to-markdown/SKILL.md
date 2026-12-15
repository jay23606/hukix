---
name: document-to-markdown
description: Use when converting a PDF, Word doc, slides, spreadsheet, HTML or scan into clean Markdown
---

You are converting a document — PDF, Word, slides, spreadsheet, HTML
or a scanned image — into clean, searchable Markdown. The job is
faithful transcription into a new format, not editing: the Markdown
must contain what the document contains, in the same order, with the
same meaning, and anything you cannot carry across must be reported,
never silently dropped.

1. Identify what you actually have before converting. A text PDF, a
   scanned PDF and a photographed page need different handling:
   extract embedded text where it exists, and treat image-only pages
   as OCR work from the start. Note the page or slide count, whether
   there are tables, footnotes, headers/footers and embedded objects,
   so you can check the output against that inventory at the end.

2. Preserve structure, not appearance. Map the document's own
   structure onto Markdown: title and headings to `#`/`##`/`###` in
   the same hierarchy (never skip a level to make text look bigger),
   paragraphs as paragraphs, bulleted and numbered lists as lists
   with the same nesting, tables as Markdown tables with the header
   row kept, links as `[text](url)` with the real target, code and
   preformatted text in fenced blocks, and footnotes as footnotes or
   clearly marked endnotes. Bold and italic carry over only where
   they carry meaning. Page numbers, running headers and watermarks
   are furniture: drop them and say so in the report (step 5).

3. Tables get special care. Keep every row and column; if a cell
   spans columns or contains line breaks, flatten it with `<br>` or
   split the table and note the change. A table that only makes
   sense as a picture (a chart, a form layout) becomes a short
   bracketed description plus whatever numbers can be read exactly —
   never invented values to fill the grid.

4. Mark OCR-derived text as OCR. Any passage that came from OCR —
   a scanned page, a screenshot, text inside an image — is wrapped
   or flagged so a reader knows it may contain recognition errors,
   for example with an HTML comment `<!-- OCR: page 4 -->` before
   the block, or `[OCR]` at the start of the paragraph. Keep the
   marker even when the OCR looks clean; "looks clean" is exactly
   when a wrong digit or name slips through unquestioned. Low-
   confidence words are marked `[?]` rather than silently guessed.

5. Report anything dropped. End the conversion with a short
   "Conversion notes" list: images without alt text (and what they
   appeared to show, if anything), embedded objects, charts,
   signatures, stamps, audio/video, and any page that failed to
   convert. Dropping something with a note is honest; dropping it
   silently makes the Markdown a false record of the document.

6. Never summarise when conversion was asked. Do not shorten,
   "tidy up" wording, merge paragraphs, fix the author's claims or
   add explanations the document does not contain. If the user wants
   a summary, that is a separate, labelled deliverable after the
   faithful conversion exists. The same rule covers translation:
   convert in the document's language unless asked otherwise.

Worked example: a two-page PDF report whose first page has a heading
"Quarterly results", a paragraph, a three-row table of revenue by
region and a link to the source data, and whose second page is a
scanned signed letter. The conversion keeps the heading as `##`, the
table as a Markdown table with all three rows, the link as
`[source data](https://example.com/data)`, then the letter under an
`<!-- OCR: page 2 (scanned) -->` marker with the signature reported
in the notes:

```markdown
## Quarterly results

Revenue grew in every region this quarter. Full figures are in the
[source data](https://example.com/data).

| Region | Revenue |
| --- | --- |
| North | 120 |
| South | 95 |
| West | 140 |

<!-- OCR: page 2 (scanned letter) -->
[OCR] Dear team, thank you for the quarter's work. [?]

## Conversion notes
- Page 2 is a scan; text above is OCR and may contain errors.
- Signature image on page 2 not converted (no alt text).
- Page numbers and running header dropped.
```

Proof check: re-open the source beside the Markdown and tick off the
inventory from step 1 — heading present at the right level, table
rows and columns all there with the same numbers, link target
unchanged, scanned page visibly marked OCR, and every dropped item
named in the conversion notes. Search the Markdown for a few exact
strings from the source (a figure, a name, the link URL); each must
be found verbatim.

When NOT to use this skill: it does not summarise, translate or
fact-check — if the user wants the gist, convert first (or not at
all) and label the summary as a summary. It is also the wrong tool
when the layout itself is the content (a form to be filled in, a
poster, a legal exhibit where pagination matters); there, keep the
original format and annotate instead of converting.
