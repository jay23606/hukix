---
name: react-patterns
description: Use when building or reviewing React or Next.js components in a Hukix scaffold
---

Hukix scaffolds React and Next.js sites that other people then
maintain, so the components should be boring in the best way:
data flows down, events flow up, state lives in exactly one
place, and the markup works with a keyboard. Most React bugs in
generated sites are not exotic — they are state copied into a
second home, effects syncing what a calculation could derive,
and list keys that scramble rows when the order changes.

1. Compose components instead of drilling props. When a value
   passes through three components that do not use it just to
   reach a fourth that does, restructure: pass the finished
   element as `children`, or split the component so the one that
   needs the data receives it directly. Composition keeps each
   component's props about its own job. Reach for context only
   for genuinely global, slow-changing values (theme, locale,
   signed-in user) — context for everything turns every render
   into a mystery about who changed what.

2. Lift state only as far as needed. State belongs in the lowest
   component that all its readers share, and no higher. A filter
   input and the list it filters share a parent, so the query
   lives there; the page header does not need it, so it does not
   get it. State lifted to the root "just in case" re-renders
   the whole page on every keystroke and makes the data flow
   impossible to trace. Conversely, two siblings keeping separate
   copies of the same value will disagree — that is the signal
   to lift, one level, to their common parent.

3. Effect discipline: derive, don't sync. If a value can be
   computed from props or other state during render, compute it
   during render — do not store it in state and update it from
   an effect. Effects are for reaching outside React: fetching,
   subscriptions, timers, writing to the DOM or storage. An
   effect that only calls a state setter with a value derived
   from other state is a render loop waiting for a second
   update to expose it, and it shows the user one stale frame
   first. When you do fetch in an effect, handle the cleanup:
   ignore or abort the response if the component unmounted or
   the inputs changed, so a slow earlier response cannot
   overwrite a newer one.

4. Keys must survive reordering. A list item's key is its
   identity, so use the record's stable id — never the array
   index for a list that can be sorted, filtered, or have items
   inserted. Index keys make React reuse the wrong row's DOM
   and local state after a reorder: the checkbox stays ticked,
   but on a different item. If the data has no id, that is a
   data problem to fix at the source, not a reason to invent
   keys from the item's text, which collide on duplicates.

5. Interactive elements must be accessible elements. A clickable
   `div` is invisible to keyboards and screen readers; use a
   real `button` for actions and a real link (`a` with `href`)
   for navigation, so focus, Enter/Space activation, and the
   announced role come free. Every form control gets a visible
   label tied to it, icon-only buttons get an accessible name,
   and focus is visible — never remove the outline without
   replacing it with something at least as clear. If a custom
   widget truly cannot be a native element, it owes the full
   keyboard behaviour of the thing it imitates, which is
   usually the sign to go back to the native element.

6. Keep components honest about their inputs. Props are the
   contract: name them for what they mean in the domain
   (`priceLabel`, not `text2`), give optional props defaults at
   the boundary, and do not mutate props or state objects in
   place — create the next value so React can see the change.
   A component that reaches out to a global or a module-level
   variable for data it should have received as a prop cannot
   be reused or tested; pass it in.

Worked example: a product list with a search box. The
anti-pattern drills the query through a layout that never uses
it, copies the filtered list into state with an effect, and keys
rows by index:

```jsx
function Page({ products }) {
  const [query, setQuery] = useState("");
  return <Layout query={query} setQuery={setQuery} products={products} />;
}
function Layout({ query, setQuery, products }) {
  return (
    <main>
      <SearchBox query={query} setQuery={setQuery} />
      <Results query={query} products={products} />
    </main>
  );
}
function Results({ query, products }) {
  const [shown, setShown] = useState(products);
  useEffect(() => {
    setShown(products.filter((p) => p.name.includes(query)));
  }, [query, products]);
  return (
    <ul>
      {shown.map((p, i) => (
        <li key={i}>{p.name}</li>
      ))}
    </ul>
  );
}
```

The fix composes instead of drilling, derives the filtered list
during render, and keys by the product id. Both versions render
the same UI — a search box above the matching product names:

```jsx
function Page({ products }) {
  const [query, setQuery] = useState("");
  const shown = products.filter((p) => p.name.includes(query));
  return (
    <Layout>
      <label>
        Search products
        <input value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <ul>
        {shown.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </Layout>
  );
}
function Layout({ children }) {
  return <main>{children}</main>;
}
```

State now lives in `Page`, the lowest component both the input
and the list share; there is no effect and no second copy of
the list to fall out of sync; reordering or filtering keeps
each row's identity; and the input has a real label.

Proof check: no prop passes through a component that does not
use it, each piece of state has one home at the lowest shared
parent, no effect exists whose job is copying derived data into
state, list keys are stable ids that survive reordering, every
interactive element is a native button/link/input with a label
or accessible name, and `loophalt_scan` plus the project tests
(`python3 -m unittest tests.selftest` in this repo) pass — with
the page also walked once by keyboard alone.

When NOT to use this skill: it is about component structure in
React/Next.js scaffolds, not visual design, CSS architecture,
or choosing a state-management library — a small site rarely
needs one, and adding one is a project decision, not a pattern
fix. It also does not cover server-component data-fetching
strategy in depth; where data is fetched is a routing and
caching decision that deserves its own pass.

---
Inspired by the ECC `react-patterns` skill (affaan-m/ECC, MIT);
rewritten from scratch for Hukix, no ECC text copied.
