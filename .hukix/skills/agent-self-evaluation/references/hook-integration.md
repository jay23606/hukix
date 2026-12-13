# Hook Integration for Session-Stop Self-Evaluation

The skill can be reminded to self-evaluate at the end of a session. Hukix hooks are configured in `.hukix.json` under `hooks`, a mapping from hook name to a command string (see the Hooks section of the Hukix docs). Project hooks only load in a trusted folder (issue #86), so trust the folder first with `hukix trust allow` if needed.

Example `.hukix.json`:

```json
{
  "hooks": {
    "Stop": "echo '[Self-Eval] Session complete. Consider running agent-self-evaluation to rate your output.'"
  }
}
```

Notes:
- The hook echoes a reminder; it does not run the evaluator automatically.
- `Stop` fires only after a turn has finished; it is observe-only, so it cannot block anything.

## Integration with the Evaluator Script

The `scripts/evaluate.py` script (in the skill folder) can be used as a standalone tool. Run it from the skill folder:

```
# From files
python3 scripts/evaluate.py --task task.txt --output response.txt
```

To integrate the script into hooks, capture the last agent output to a file first, then run the script. Hukix has no command matcher syntax, so a hook command is fixed per event; use the echo reminders above instead of matching test commands.

## Manual Usage (Recommended)

The most reliable approach is manual invocation - the agent runs self-evaluation as part of its workflow when the `agent-self-evaluation` skill is active, without requiring hook configuration. The skill's "When to Activate" section already covers trigger conditions (multi-file changes, debugging sessions, design documents).
