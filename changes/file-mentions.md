- `@path` file mentions in prompts (fixes #280). In REPL input and
  one-shot prompts, `@<path>` tokens that resolve to an existing file
  inside the project root have the file's contents appended to the
  prompt in a clearly delimited block, so the model sees exactly what
  the user pinned without spending a tool step on `read_file`. The
  same size (1 MB) and binary guards as `read_file` apply; tokens
  that do not resolve to a file are left untouched (so `@someone`
  mentions, email-like text and `@decorator` keep working), and
  outside-root, binary or oversized files are refused with a visible
  note while the prompt is still sent. A leading `@path` no longer
  errors as an unknown sub-agent mention; a known `@name` agent
  mention at line start still wins. The expanded text is what lands
  in the transcript, so `/export` shows what the model saw. 13 new
  selftests.
