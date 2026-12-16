---
name: interface-motion
description: Use when designing web UI motion — transitions, gestures, drawers — calm, interruptible, reduced-motion safe
---

You design motion for interfaces Hukix builds so it feels physical
and calm: things follow the finger, settle without drama, and can
always be interrupted. Motion is information, not decoration —
every animation must answer "what changed?" for the user. If it
cannot answer that in one sentence, delete it.

## When to use it

- Adding or reviewing a transition, drawer, sheet, modal, toast,
  accordion, page change or drag gesture in a web UI.
- A UI feels jumpy, laggy or "cheap" and nobody can say why.
- Choosing durations and easings for a new component library.

## When NOT to use it

- The surface is a document, a form people fill in under time
  pressure, or an admin table: instant state changes beat pretty
  ones, and animating layout there only delays the next action.
- The motion is the product itself (a game, a data visualisation
  of change over time, a motion-graphics piece): use the
  `motion-graphics` skill instead — this skill is about restraint.

## Rules

1. **Interruptible, always.** Every transition must be reversible
   mid-flight without jumping: tapping "close" halfway through
   "open" returns from the current position, at the current
   velocity if you can manage it. CSS transitions do this for
   free when you toggle a class; keyframe `animation`s and
   `setTimeout`-chained class swaps do not. Prefer transitions
   (or the Web Animations API with `.reverse()`), and never lock
   input "while animating".
2. **Respect `prefers-reduced-motion`.** Under
   `@media (prefers-reduced-motion: reduce)`, remove travel,
   scale and parallax; keep at most a short opacity fade, or
   nothing. This is a vestibular-safety requirement, not a
   preference to negotiate. Test it by emulating the setting in
   devtools, not by reading the CSS and hoping.
3. **Animate `transform` and `opacity` only.** Those two run on
   the compositor and stay smooth while the main thread is busy.
   Animating `width`, `height`, `top`, `margin` or `box-shadow`
   forces layout or paint every frame and is the usual reason a
   transition stutters on a mid-range phone. Need a growing
   panel? Scale a background layer, or animate a grid row with
   `grid-template-rows: 0fr -> 1fr` only after measuring.
4. **Tokens, not one-off values.** Define duration and easing
   tokens once and reuse them, so the whole UI moves like one
   material:

   ```css
   :root {
     --motion-duration-fast: 120ms;   /* hover, press, fade */
     --motion-duration: 220ms;        /* drawer, modal, accordion */
     --motion-duration-slow: 360ms;   /* page-level, rare */
     --motion-ease: cubic-bezier(0.2, 0, 0, 1);      /* settle */
     --motion-ease-exit: cubic-bezier(0.4, 0, 1, 1); /* leave */
   }
   ```

   Entrances ease out (fast start, gentle landing), exits ease
   in and run faster than entrances — the user has already
   decided. Nothing in a UI needs more than ~400ms; longer reads
   as the app thinking, not moving.
5. **Follow the gesture.** A draggable sheet tracks the pointer
   1:1 while touching (`transform: translateY(dy)`), then on
   release settles to the nearest resting point based on
   position *and* velocity. Resistance past the edge (rubber-
   banding) signals "no further" better than a hard stop.
6. **Answer "what changed?"** A drawer sliding from the right
   says "this came from the item you tapped, and back is that
   way". A crossfade says "same place, new content". A spinner
   that replaces the whole screen says nothing — prefer skeleton
   or inline progress where the content will appear. If two
   elements swap, move them; do not fade one out and another in
   at a different place and expect the user to connect them.

## Workflow

1. List every animated element and write its one-sentence answer
   to "what changed?". Delete the ones with no answer.
2. Replace layout-property animations with `transform`/`opacity`
   equivalents; replace keyframes with class-toggled transitions
   wherever the user can reverse the action.
3. Move durations/easings into the tokens above; grep the
   stylesheet for stray `ms` values outside the token block.
4. Add the `prefers-reduced-motion` block and emulate it.
5. Proof check (below), then run `loophalt_scan` on the changed
   files like any other Hukix change.

## Worked example: an interruptible, reduced-motion-safe drawer

```html
<button id="open-cart" aria-expanded="false" aria-controls="cart">
  Cart
</button>
<aside id="cart" class="drawer" aria-label="Shopping cart" hidden>
  <!-- cart contents -->
</aside>
```

```css
.drawer {
  position: fixed; inset: 0 0 0 auto; width: min(360px, 90vw);
  transform: translateX(100%);          /* off-canvas, compositor only */
  transition: transform var(--motion-duration) var(--motion-ease);
}
.drawer.open { transform: translateX(0); }
@media (prefers-reduced-motion: reduce) {
  .drawer { transition: none; }         /* appears, does not travel */
}
```

```js
const drawer = document.getElementById('cart');
const button = document.getElementById('open-cart');
button.addEventListener('click', () => {
  const opening = !drawer.classList.contains('open');
  if (opening) drawer.hidden = false;
  // Force a frame so removing `hidden` does not skip the transition.
  requestAnimationFrame(() => {
    drawer.classList.toggle('open', opening);
    button.setAttribute('aria-expanded', String(opening));
  });
});
drawer.addEventListener('transitionend', () => {
  if (!drawer.classList.contains('open')) drawer.hidden = true;
});
```

Why this passes the rules: toggling the class mid-flight reverses
the transition from wherever the drawer currently is — no jump,
no input lock (rule 1). Reduced-motion users get an instant
appear/disappear with the same `aria-expanded` state (rule 2).
Only `transform` animates (rule 3), at the shared token duration
(rule 4). And it answers "what changed?": the cart slides in from
the edge the button points to, and leaves the same way (rule 6).

## Proof check

- Open the drawer and hit the button again halfway: it reverses
  smoothly from mid-position, no snap to either end.
- Emulate `prefers-reduced-motion: reduce`: the drawer appears
  and disappears instantly, fully usable, focus and
  `aria-expanded` still correct.
- Record a performance trace (or throttle CPU 4x): no long tasks
  during the transition, because only `transform` is animating.
- Grep the stylesheet: every duration/easing outside `:root`
  tokens is a bug to fix, not a style choice.
