---
name: tdd-workflow
description: Use when building a feature or fixing a bug test-first, red-green-refactor in small steps
---

You build the change test-first. Hukix already has a
run-before-ship rule; test-driven development is that rule in its
strongest form, because the proof exists before the code does and
the failing run is part of the record, not an afterthought. This
skill is the red-green-refactor loop itself: one behaviour, one failing test, the
smallest code that passes it, then a tidy-up that keeps it green.

## When to use it

- A new feature with acceptance criteria you can state as examples:
  given this input, the user sees that output.
- A bug fix, where the first job is a test that reproduces the bug
  on the current code and only then the fix that turns it green.
- Refactoring code that has no tests yet: pin the current behaviour
  with tests first, then move the code underneath them.

## When NOT to use it

- Spikes and exploration, where you do not yet know what the right
  behaviour is. Write throwaway code to learn, throw it away, then
  TDD the real thing with what you learned.
- Throwaway scripts and one-off migrations that run once and are
  deleted; a test suite for them costs more than the script.
- Prose-only changes (README, a skill, a changelog fragment): pin
  that the file loads or parses if a loader exists, and stop there.

## Workflow

1. Start from the acceptance criteria, not from the code. Pick the
   smallest criterion and restate it as one concrete example with
   real values: this input, this observable result. If you cannot
   write the example, the criterion is not understood yet — ask or
   spike before writing any test.
2. Red: write the failing test for that one behaviour, and only
   that behaviour. One behaviour per test, named after the
   behaviour (`test_expired_token_is_rejected`, not `test_auth_2`).
   Drive the real entry point — in Hukix that is `la.run_tool`,
   `la.agent_turn` with a `ScriptedProvider`, or the loader under
   test — and mock only the boundary (provider, network, clock).
3. Run the test and read the failure. It must fail for the right
   reason: the behaviour is missing or wrong, shown by an assertion
   naming expected versus actual. A collection error, an import
   error or a typo means the test itself is broken; fix the test
   until the failure is the honest one. Never skip this run — a
   test you have never seen fail proves nothing.
4. Green: write the smallest change that makes the test pass. Not
   the general solution, not the next criterion, not a cleanup you
   noticed on the way. Hard-coding is allowed only as a stepping
   stone the next test will force you to generalise; if no next
   test is coming, write the real thing now.
5. Run the new test, then the neighbouring tests, then — before
   calling the step done — the whole suite (`python3
   tests/selftest.py` in this repo). Green means everything green,
   not just your test.
6. Refactor only on green. Rename, extract, delete duplication,
   simplify — in small moves, re-running the tests after each one.
   If a refactor turns a test red, undo the move, not the test.
   Never refactor and add behaviour in the same step: when a test
   fails you must know which kind of change broke it.
7. Repeat from step 1 for the next criterion. Keep each cycle
   minutes long; if a cycle stretches, the step was too big —
   split the behaviour until the test is writable again. Stop when
   every acceptance criterion has a test that was seen failing
   first, and finish with `loophalt_scan` on the touched code the
   way any Hukix change does.

## Worked example

Criterion: "a discount code of `SAVE10` takes 10% off the total."
In a Hukix-scaffolded Python project with `pytest`:

```python
# test_pricing.py — written first, before pricing.py exists
from pricing import total_with_discount

def test_save10_takes_ten_percent_off():
    assert total_with_discount(200, "SAVE10") == 180
```

Red — run it and read the honest failure:

```text
$ python3 -m pytest test_pricing.py -q
FAILED test_pricing.py::test_save10_takes_ten_percent_off
    ModuleNotFoundError: No module named 'pricing'
```

That failure is the missing behaviour, so write the smallest code
that satisfies it:

```python
# pricing.py
def total_with_discount(total, code):
    if code == "SAVE10":
        return total * 0.9
    return total
```

Green: the test passes. Next criterion — "an unknown code leaves
the total unchanged" — gets its own test first
(`assert total_with_discount(200, "NOPE") == 200`), which already
passes against the code above; that is fine, it pins the behaviour
before a later refactor can break it. Then refactor on green: move
the codes into a table (`{"SAVE10": 0.9}`) so the next code is a
one-line addition, re-run both tests, and only then take the next
criterion. Each behaviour arrived with a test that was seen failing
or pinning, and no step mixed new behaviour with cleanup.

## Proof check

- Every acceptance criterion maps to a test that was run red first,
  with the failure naming the missing behaviour — not a syntax or
  import error left unread.
- The full suite passes at the end (`python3 tests/selftest.py`
  here), and its total rose by exactly the tests added.
- No refactor landed in the same step as new behaviour; the history
  of small cycles shows red, green, refactor as separate moves.
- `loophalt_scan` is clean on the touched files.

---
Inspired by the ECC `tdd-workflow` skill (affaan-m/ECC, MIT);
rewritten from scratch for Hukix, no ECC text copied.
