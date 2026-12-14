---
name: python-testing
description: Use when writing or fixing Python tests, especially Hukix selftests that gate a merge
---

You write Python tests that would actually catch a regression, for
this repo first and for Python projects Hukix builds second. Hukix
itself is Python with zero dependencies, and `tests/selftest.py` is
the merge gate: a change whose tests never ran, or that only asserts
on internals, is not verified no matter how green it looks.

## When to use it

- Adding a tool, provider, loader or CLI behaviour to Hukix, or
  fixing a bug in one: the fix ships with a test that fails without
  it.
- Writing tests for a Python project Hukix scaffolded, in whatever
  runner that project already uses.
- A test is flaky, slow, order-dependent or passing for the wrong
  reason and needs to be made hermetic.

## When NOT to use it

- The change is prose only (README, a skill, a changelog fragment):
  a loader test pinning that the file parses is enough; do not
  invent unit tests for sentences.
- You are checking a live external service. These tests are hermetic
  by design; a real API call belongs in a manual smoke check, never
  in the suite that gates a merge.

## Workflow

1. Match the runner already in the project. Hukix uses the standard
   library only: `unittest` classes in `tests/selftest.py`, run with
   `python3 tests/selftest.py` (or one class with
   `python3 -m unittest tests.selftest.TestAutoMemory`). A scaffolded
   project with `pytest` in its manifest gets `test_*.py` files and
   plain `assert`; do not add a second framework beside the first,
   and never add a dependency to Hukix to test Hukix.
2. Drive the real entry point, mock only the boundary. A Hukix tool
   is tested through `la.run_tool(ctx, "<tool>", {...})`, the agent
   loop through `la.agent_turn(...)` with a `ScriptedProvider`, a
   loader through `la.load_skills(root)`. The provider, the network
   and the clock are boundaries; Hukix's own functions are not.
   Mocking the code under test proves the mock works.
3. Give every test its own world. A `tempfile.TemporaryDirectory`
   as the project root, a `la.Context(root, auto_yes=True,
   print_fn=lambda s: None)`, `HOME` patched with
   `patch.dict(os.environ, {"HOME": home})` when user-level files
   are involved, and cleanup in `tearDown`. No test writes into the
   real repo, the real home directory or a shared fixture folder,
   so tests pass in any order and in parallel.
4. Prefer small fixtures over setUp sprawl. `setUp` builds only
   what every test in the class needs (temp root, context); each
   test then arranges its own files in a few lines, or calls a
   `_write_<thing>` helper on the class. If `setUp` grows branches
   for individual tests, split the class instead.
5. Parametrise the cases, do not copy the test. Provider and tool
   behaviour repeats across names: loop over a table of
   `(input, expected)` pairs inside one test, or use
   `self.subTest(case=...)` so one failure still reports the rest.
   In pytest projects the same idea is `@pytest.mark.parametrize`.
   A new provider then costs one table row, not one more copy of
   the test body.
6. Mock HTTP at the boundary only. Patch the one function that
   would open a socket (in Hukix, the provider's HTTP helper) and
   feed it recorded response shapes: success, 401, 429 with
   `Retry-After`, a malformed body. Assert on what the user sees —
   the classified error, the retry, the message — not on how many
   internal helpers were called. Never let a test resolve DNS or
   reach a real host; a suite that needs the network is a suite
   that fails in CI for unrelated reasons.
7. Name tests after behaviour, one behaviour each:
   `test_user_scope_fact_recalls_in_every_project`, not
   `test_remember_2`. The name is the first line of the failure
   report; make it say what broke. Assert on observable results —
   the tool's return string, the file written, the listing printed
   — and assert the error path too: a failing tool call returns an
   `error: ...` string and the loop survives, it never raises
   through.
8. Prove the test can fail. Before calling it done, break the
   behaviour on purpose (or check the test against the code before
   your fix) and watch it go red, then restore and watch it go
   green. Then run the whole suite, not just your class, and
   confirm the total went up by the number of tests you added.

## Worked example

A small Hukix-style function and its test, end to end. The function
classifies a provider HTTP status; the test drives it directly
because it is a pure function, and parametrises the table:

```python
# in hukix.py (illustrative)
def classify_status(status):
    if status in (401, 403):
        return "auth"
    if status == 429:
        return "rate-limit"
    if status >= 500:
        return "network"
    return "unknown"
```

```python
class TestClassifyStatus(unittest.TestCase):
    def test_status_maps_to_error_kind(self):
        cases = [(401, "auth"), (403, "auth"), (429, "rate-limit"),
                 (500, "network"), (503, "network"), (418, "unknown")]
        for status, kind in cases:
            with self.subTest(status=status):
                self.assertEqual(la.classify_status(status), kind)
```

Run it: `python3 -m unittest tests.selftest.TestClassifyStatus`
reports `OK`. Now the proof check — deliberately break one
expectation, `(429, "auth")`, and run again: the suite must fail
with `AssertionError: 'rate-limit' != 'auth'` naming the 429
subTest, while the other five cases still run and pass. If that
broken assertion ever passes, the test is not testing anything.
Restore `(429, "rate-limit")`, re-run the class, then run the full
`python3 tests/selftest.py` and confirm the count rose by one.

## Proof check

- The new test fails on the code before the change and passes
  after it (step 8), with the failure naming the behaviour.
- The full selftest passes and its total increased by exactly the
  tests added; no test was skipped, deleted or weakened to get
  there.
- The suite still passes with the network off and from a clean
  checkout: no real home directory, API key or repo file was
  touched.
- `loophalt_scan` on the changed files reports no new findings.

---
Adapted for Hukix from the ECC `python-testing` skill
(affaan-m/ECC, MIT licence): the concept is ECC's, the wording,
examples and Hukix selftest workflow above are written from
scratch for this repo.
