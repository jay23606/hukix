- New `document-to-markdown` skill (fixes #500): shipped skill
  at `.hukix/skills/document-to-markdown/SKILL.md` covering
  faithful conversion of PDFs, Word docs, slides,
  spreadsheets, HTML and scans — preserve headings, tables,
  lists and links, mark OCR-derived text as OCR, report
  anything dropped instead of silently losing it, and never
  summarise when conversion was asked. Worked example with a
  heading/table/link fixture plus a marked OCR page.
  Registered in `docs/writing-skills.md` and asserted by the
  shipped-examples selftest.
