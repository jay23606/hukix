---
name: motion-graphics
description: Use when building original code-based motion graphics, product demos or short explainers that must render cleanly
---

You are building a short motion piece in code — HTML, CSS, SVG or
Canvas — a product demo, an explainer, an animated diagram. The
piece is finished only when a rendered frame proves it looks right,
not when the animation code merely runs without errors. Motion
that clips its own headline is a defect, however smooth the easing.

1. Storyboard the beats before coding. Write the piece as a short
   list of beats, one line each: what is on screen, what changes,
   and the one idea that beat lands. Give each beat a duration and
   add them up; a 20-second explainer gets about five beats, not
   fifteen. Note the exact on-screen text for every beat now, while
   it is cheap to shorten — text invented mid-animation is how
   headlines end up too long for the frame. If a beat needs a
   paragraph to explain itself, it is two beats or it is a web page.

2. Keep every asset original. Copy, layout, shapes, icons and
   timing are written for this piece. A described style may be
   remade — "flat shapes, bold type, one accent colour" is a
   direction anyone may follow — but a third-party asset may not
   be copied: no traced logos, no lifted illustrations, no
   screenshots of someone else's product, no font or music track
   without a licence that covers this use. When the user supplies
   their own logo, product shots or brand font, use those and say
   so; when they point at a reference video, take the technique,
   not the frames.

3. Design inside the safe areas first. For 16:9 (1920x1080) keep
   text and logos inside a 5% inset — x from 96 to 1824, y from 54
   to 1026. For 9:16 (1080x1920) the same 5% inset gives x from 54
   to 1026, y from 96 to 1824, and phone players cover more: keep
   essential text out of roughly the top 12% and bottom 20%, where
   titles, captions and buttons sit. Backgrounds and decoration may
   bleed to the edges; words may not. Build one layout that
   reflows between the two ratios instead of stretching one canvas
   — a headline sized for 16:9 will clip in 9:16 unless its box,
   line breaks and font size are set per ratio.

4. Animate with restraint and an exit. One thing moves at a time
   unless the beat is about two things meeting. Ease in and out,
   hold each finished state long enough to read (a rough floor is
   one second per five words of new text), and let elements leave
   the way the storyboard says instead of vanishing on a cut the
   viewer has to decode. Respect `prefers-reduced-motion`: ship a
   still or cross-fade version that carries the same beats, and
   caption any narration — a demo that only works with sound on,
   at full motion, works for fewer people than it should.

5. Render a proof frame and inspect it. Export or screenshot at
   least one frame per beat — the busiest frame, where the most
   text is on screen — at both 16:9 and 9:16, and actually look at
   the proof frame: no clipped or overflowing text, nothing
   hiding under the player chrome, contrast readable at arm's
   length, spelling checked in the render rather than the source.
   If a clip can be exported, watch it once at full speed; timing
   problems (a beat that flashes past, a hold that drags) do not
   show in stills. Fix what the frame shows, re-render, and only
   then deliver — with the proof frames named so the user can see
   what was checked.

Worked example: a 15-second explainer for a fictional backup tool,
"Backups that check themselves". Storyboard first, five beats:
(1) 0-3s, a folder icon and the headline "Your backup ran."
(2) 3-6s, a question mark replaces the tick: "Did it work?"
(3) 6-10s, three checks tick in one by one — "Files counted",
"Checksum matched", "Restore tested". (4) 10-13s, the tick
returns, bigger: "Checked, not hoped." (5) 13-15s, name and one
line: "Backups that check themselves." All shapes are plain SVG
drawn for this piece, the copy is original, and no third-party
asset appears. Layout per ratio: at 16:9 the headline sits in a
box from x=240 to x=1680 (inside the 96..1824 safe area) at y=420;
at 9:16 the same headline reflows to two lines in a box from x=90
to x=990 (inside 54..1026) at y=760, clear of the top 12% (230px)
and bottom 20% (from y=1536) player zones. Proof check: render
beat 3, the busiest frame, at both ratios and inspect the proof
frame — all three check labels fully inside their boxes, no
clipped text at either aspect ratio, the tick not touching the
safe-area edge — then watch the exported clip once to confirm
each check holds long enough to read before the next lands.

Proof check before delivery: storyboard beats match what renders,
in order, at the planned durations; every asset is original or
user-supplied and licensed; proof frames at 16:9 and 9:16 were
rendered and inspected with no clipped text and nothing under the
player chrome; the reduced-motion and captioned versions carry
the same beats; and the clip was watched once at full speed.

When NOT to use this skill: it is the wrong tool for filming or
editing real video, for character animation, and for anything
that needs a licensed track, stock footage or a third-party brand
asset recreated — those need footage, rights and tools this
code-based workflow does not provide. It also does not replace a
designer for a flagship brand film; it makes short, honest,
code-built pieces that render cleanly.
