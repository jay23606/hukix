- Nested sub-agents with a configurable depth limit (fixes #59).
  `spawn_agent` / `spawn_agents` are no longer single-level: a
  sub-agent may spawn its own sub-agents up to `max_sub_agent_depth`
  levels below the main agent (default 2, so main -> child ->
  grandchild is a three-level delegation; `--max-sub-agent-depth` or
  the `max_sub_agent_depth` config key, 1 = old single level, 0 = no
  spawning). Depth is shown in every sub-agent log line
  (`[sub-agent depth=1/2]`, with starting/finished lines), and
  accounting is hierarchical: steps, token usage and estimated spend
  fold back level by level, so a parent's turn totals, `--max-steps`
  budget and session token/spending caps all include descendants.
  Hitting the cap returns a clear depth-cap error to the parent
  instead of recursing, which is also the cycle prevention. A named
  agent's tool restrictions are merged into its descendants, so a
  read-only agent cannot write through an unrestricted grandchild.
  6 new selftests, including a three-level scripted delegation
  verifying budget roll-up.
