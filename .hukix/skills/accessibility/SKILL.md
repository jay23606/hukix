---
name: accessibility
description: Use when building or reviewing web UI for keyboard, screen-reader, contrast and form accessibility
---

You build or review a web UI in this project for accessibility. This
is a condensed adaptation of the ECC `accessibility` skill
(affaan-m/ECC) for Hukix projects: it targets the sites and apps Hukix
scaffolds (static HTML, Next.js, Astro-style pages and forms) and keeps
the ECC discipline — semantic HTML first, keyboard operability, visible
focus, labelled controls, sufficient contrast — as a checklist you can
apply to the markup already in the project, without adding a library.

1. Start with semantic HTML, not ARIA. Use `header`, `nav`, `main`,
   `footer`, real headings in order (`h1` once, then `h2`, `h3` without
   skipping levels for looks), lists for lists, `button` for actions and
   `a href` for navigation. A `div` with a click handler is not a
   button: it is unreachable by keyboard and invisible to a screen
   reader. Add ARIA only where native semantics cannot express the
   widget, and then implement the full pattern (roles, states and
   keyboard behaviour together), never a role alone.
2. Make everything keyboard-operable. Every interactive element must be
   reachable with Tab in a logical order, operable with Enter/Space
   (and arrow keys inside composite widgets like menus and tabs), and
   escapable with Escape where it opens something. Never remove the
   focus outline without replacing it with a visible focus style of at
   least equal clarity; check `:focus-visible` styling on links,
   buttons, inputs and custom controls. Add a skip link
   ("Skip to content") as the first focusable element on pages with
   repeated navigation.
3. Label every control and describe every image. Each form field gets
   a visible `label` tied with `for`/`id` — a placeholder is not a
   label. Group related fields with `fieldset`/`legend`, mark required
   fields in text (not colour alone), and tie hints and errors to the
   field with `aria-describedby`. Images that carry information get
   short, meaningful `alt` text; purely decorative images get
   `alt=""` so screen readers skip them. Icon-only buttons get an
   accessible name (`aria-label`) that says what they do.
4. Announce errors and changes, do not just colour them. On a failed
   submit, show an error summary at the top linking to each problem
   field, move focus to that summary, and put the same message inline
   next to the field. Never convey state by colour alone — pair it
   with text or an icon with a text alternative. Content that updates
   without a page load (toasts, inline validation, cart counts) goes in
   an `aria-live` region (`polite` for status, `assertive` only for
   urgent errors) so it is announced instead of silently changing.
5. Check contrast and text scaling. Body text needs a contrast ratio
   of at least 4.5:1 against its background (3:1 for large text and
   for UI component boundaries and focus indicators) — check muted
   greys, placeholder text and text over images, not just the main
   palette. Use relative units (`rem`) for text, let the layout
   survive 200% zoom and a 320px-wide viewport without horizontal
   scrolling or clipped controls, and never disable pinch zoom with
   `user-scalable=no`.
6. Respect motion and pointer preferences. Wrap non-essential
   animation in a `prefers-reduced-motion` media query and turn it off
   (or reduce it to a fade) when the user asks for less motion; nothing
   may flash more than three times per second. Interactive targets
   should be at least about 44x44 CSS pixels, with enough spacing that
   adjacent targets are not hit by mistake, and no action may depend
   on hover alone — the same content and controls must work with touch
   and keyboard.
7. Keep forms forgiving. Use the right `type` and `autocomplete`
   attributes (`email`, `tel`, `name`, `street-address`, …) so
   browsers and assistive tech can fill fields correctly, do not clear
   a form on a validation error, and do not impose a time limit on
   completing it without warning and a way to extend it. Confirm
   destructive actions in text, and make the confirmation itself
   keyboard-operable with focus moved into it and returned afterwards.
8. Verify the way Hukix verifies a build. Tab through the whole page
   with the keyboard alone and confirm focus is always visible and in
   order; run the project's own test/build command from its manifest
   or README; check headings, labels and alt text in the rendered
   markup (Hukix's `read_file`/`grep` on the templates is enough for a
   first pass); then run `loophalt_scan` on the changed pages. Report
   what you checked — keyboard path, contrast pairs, form errors — and
   name anything you could not verify (for example, a real screen
   reader pass) instead of claiming full WCAG conformance.
