---
name: typescript-patterns
description: Use when writing or reviewing TypeScript for the VS Code extension or a generated Next.js scaffold
---

You write TypeScript that makes wrong states hard to represent, for
the surfaces Hukix actually ships in TypeScript: the VS Code
extension and the generated Next.js scaffolds. The patterns below
are a small, strict core — reach for them before reaching for a
library or a clever generic.

1. Turn strict mode on and keep it on. `"strict": true` in
   `tsconfig.json` is the baseline; it bundles `strictNullChecks`,
   `noImplicitAny` and friends, and most of the value in this skill
   evaporates without it. In a codebase that is not strict yet, do
   not flip the flag for the whole repo in an unrelated change:
   enable it for the files you touch (a stricter local tsconfig, or
   fixing the errors your change surfaces) and say so in the PR.
   Never silence a strict error with a blanket `// @ts-ignore` or a
   cast through `any` — that deletes the check the flag exists to
   provide. A targeted `// @ts-expect-error` with a reason is the
   honest version, because it fails loudly once the error goes
   away.

2. Model tool and API results as discriminated unions. A result
   that is either a value or an error should be two shapes joined
   by a literal tag, not one shape with optional everything:

   ```ts
   type ToolResult =
     | { ok: true; output: string }
     | { ok: false; error: string };
   ```

   With the tag, `if (result.ok)` narrows the type and the compiler
   — not a comment — guarantees `output` exists exactly when
   `error` does not. The same shape fits fetch outcomes, parse
   results and state machines: one literal field (`ok`, `kind`,
   `status`), one variant per state, no boolean-plus-optional soup
   where impossible combinations type-check.

3. Use `unknown`, not `any`, at every boundary. Data crossing into
   your code — `JSON.parse`, a fetch body, a message from the
   extension host, a config file — starts as `unknown`. `any`
   switches the checker off for everything it touches and spreads
   silently; `unknown` forces one explicit narrowing step at the
   edge, after which the rest of the code works with real types.
   Reserve `any` for the rare interop seam you can name, keep it
   contained in one function, and convert to a real type before
   returning.

4. Narrow boundary data with a type guard, and validate, do not
   cast. `payload as User` asserts; it checks nothing, so a changed
   API turns into `undefined` three functions later. A guard
   function with a `value is Account` predicate checks the fields
   you actually rely on and earns the narrowing:

   ```ts
   interface Account {
     id: string;
     plan: string;
   }

   function isAccount(value: unknown): value is Account {
     if (typeof value !== "object" || value === null) return false;
     const record = value as Record<string, unknown>;
     return typeof record.id === "string"
       && typeof record.plan === "string";
   }
   ```

   Check only what you use — a guard that mirrors the whole API
   schema rots with it — and return a discriminated-union error
   (step 2) when the guard fails, naming the field that was wrong,
   instead of throwing a bare `TypeError` at the caller.

5. Make switches exhaustive with a `never` check. When you switch
   over a discriminated union, the `default` branch should assign
   the value to a `never`-typed constant. While every variant is
   handled that assignment compiles; the day someone adds a variant
   and forgets this switch, the assignment stops compiling and
   points at the exact spot to update. Without it, the new variant
   falls into `default` at runtime and fails silently in
   production instead of loudly in the editor.

6. Prefer narrow, literal types over wide ones where the domain is
   closed: `type Mode = "plan" | "build"` over `string`, readonly
   arrays for data callers must not mutate, and `as const` for
   lookup tables whose keys other code switches on. Every widening
   you avoid is a runtime check you do not have to write.

Worked example: a scaffolded Next.js route handler fetches a user
from an upstream API and returns a tool-style result. It combines
the steps — `unknown` at the boundary, a guard instead of a cast, a
discriminated union out, and an exhaustive switch over it:

```ts
interface User {
  id: string;
  name: string;
}

type LoadResult =
  | { ok: true; user: User }
  | { ok: false; error: string };

function isUser(value: unknown): value is User {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === "string"
    && typeof record.name === "string";
}

function parseUser(payload: unknown): LoadResult {
  if (!isUser(payload)) {
    return { ok: false, error: "payload is not a user" };
  }
  return { ok: true, user: payload };
}

function describe(result: LoadResult): string {
  switch (result.ok) {
    case true:
      return `user ${result.user.id}: ${result.user.name}`;
    case false:
      return `failed: ${result.error}`;
    default: {
      const exhaustive: never = result;
      return exhaustive;
    }
  }
}

const payload: unknown = JSON.parse('{"id":"u1","name":"Ada"}');
console.log(describe(parseUser(payload)));
console.log(describe(parseUser({ id: 7 })));
```

Note the failure path is a value the caller must handle, not an
exception and not an `undefined` field: `describe` cannot forget
the error case, and adding a third `LoadResult` variant breaks the
`never` assignment until `describe` learns about it.

Proof check: run the project's own gate first (`npm run build` or
the scaffold's typecheck script). For a standalone snippet, extract
it to a file and run `tsc --strict --noEmit snippet.ts` — the
example above compiles clean under `--strict`, and deliberately
breaking it (returning `{ ok: true }` with no `user`, or deleting a
`case` from `describe`) must produce a compile error; if it does
not, the types are decoration. In this repo, also run
`python3 -m unittest tests.selftest` so the shipped-skill loader
test stays green, and `loophalt_scan` on the files you touched.

When NOT to use this skill: plain-JavaScript surfaces stay plain —
the current `vscode-extension/` code is JavaScript, so do not
convert it or a user's JS project to TypeScript just to apply
these patterns; use them where TypeScript already is, or where the
user asked for it. It is also the wrong tool for runtime schema
validation of untrusted input at scale (a validation library the
project already uses beats hand-written guards), and for type-level
cleverness — mapped-type puzzles that only their author can read
cost more than the bugs they prevent.

---

Adapted for Hukix from the ECC `typescript-patterns` skill
(affaan-m/ECC, MIT licence), rewritten from scratch in original
wording for the VS Code extension and Next.js scaffold surfaces;
ECC is credited as the inspiration, no ECC text is copied.
