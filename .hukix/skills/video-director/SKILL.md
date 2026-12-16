---
name: video-director
description: Use when turning one prompt into a finished short video — story bible, shot list, keyframes, captions and a QC receipt
---

You direct a short video the way a careful editor would: plan on
paper first, render cheap tests before expensive finals, and never
deliver a file you have not watched. Generation is the easy part;
consistency across shots and honest QC are the job.

## When to use it

- The user wants a finished video from a prompt: a product clip, an
  explainer, a social post, a demo of something Hukix built.
- A video exists but shots disagree with each other (faces, colours,
  logos drift), captions are missing, or nobody checked the export.

## When NOT to use it

- The user needs a screen recording of real software behaving
  truthfully. Record the screen; do not generate a lookalike.
- There is no way to inspect the assembled file before delivery
  (no frames, no transcript, no duration). An unwatched video is a
  draft, and must be labelled one.

## The pipeline

1. **Story bible first.** One page that every later step obeys:
   subject, setting, palette, lighting, character/product
   description in fixed words, logo and typography, what must never
   appear. Reuse the bible's exact phrasing in every shot prompt —
   paraphrasing it per shot is how consistency dies.
2. **Beat sheet.** The story in beats with timings that sum to the
   target duration. If the beats do not add up on paper, they will
   not add up in the edit.
3. **Shot list.** One row per shot: duration, framing, action,
   camera move, dialogue/voice line, caption text. Every beat maps
   to at least one shot; every shot earns its seconds.
4. **Keyframes before clips.** Generate one still per shot and check
   them side by side against the bible. Fixing a still is cheap;
   fixing a rendered clip is not.
5. **Cheap motion tests, then finals.** Short/low-resolution renders
   to prove movement and timing, then final renders only for shots
   that passed. Never render everything at final quality first.
6. **Voice and sound.** Record or synthesise narration from the
   shot list's lines; keep a transcript — it becomes the captions
   and the QC reference. Music and effects only from original or
   licence-clean sources, credited in the receipt.
7. **Captions burned in.** Most short video is watched muted.
   Burn captions into the picture (not only a sidecar file), keep
   them inside safe margins, and check them against the transcript
   word for word.
8. **Assemble, then inspect.** Join clips, voice, captions and
   music; export; then watch the export — extract frames at each
   shot boundary, check duration, loudness and caption legibility
   on the actual file, not the project.
9. **Proof receipt.** Deliver with a short receipt: duration,
   resolution, shot count, caption check, assets/models used with
   their licences, and the QC checklist results.

## Assets and licences

Use only original or licence-clean assets and models: your own
generation, public-domain or permissively licensed stock/music, and
fonts whose licence allows embedding in video. If a licence is
unclear, the asset does not go in — note the substitution in the
receipt instead of hoping nobody asks.

## Worked example: a 30-second product clip

Story bible (excerpt): "Matte black travel mug on a pale oak desk,
soft window light from the left, teal accent colour #0E7C7B, clean
sans-serif captions, no people, no other brands visible."

Beat sheet:

| Time | Beat |
|---|---|
| 0–4s | Problem: coffee gone cold, clock ticking |
| 4–10s | Mug introduced, steam rising |
| 10–20s | Three quick proofs: 12h heat, leak-proof, fits cup holder |
| 20–27s | Morning routine, mug grabbed on the way out |
| 27–30s | Logo, tagline, call to action |

Shot list (excerpt):

| # | Dur | Framing | Action | Voice | Caption |
|---|---|---|---|---|---|
| 1 | 4s | Close-up | Cold coffee, spoon clinks | "Cold again?" | Cold again? |
| 2 | 6s | Medium | Mug slides in, steam | "Meet the mug that keeps up." | Keeps drinks hot 12 hours |
| 3 | 10s | Three cuts | Thermometer, tipped mug, cup holder | "Twelve hours hot. Leak-proof. Fits anywhere." | 12h hot · leak-proof · fits anywhere |
| 4 | 7s | Wide | Desk to door, mug in hand | "Your morning, handled." | Your morning, handled |
| 5 | 3s | Static | Logo + tagline | — | Order today |

Caption step: build captions from the voice transcript, burn them
in at export, then extract one frame per shot from the exported
file and read every caption off the frames.

QC checklist (pass/fail, recorded in the receipt):

- [ ] Duration 30s ± 1s; resolution and aspect as briefed.
- [ ] Every shot matches the story bible (same mug, palette, light).
- [ ] No warped hands/faces/text; logo spelled correctly.
- [ ] Captions present, legible, word-for-word with the transcript.
- [ ] Voice clear over music; no clipping; loudness even.
- [ ] First frame works as a thumbnail; last frame holds the CTA.
- [ ] All assets/models original or licence-clean, listed.

## Proof check

- [ ] Beat sheet timings sum to the target duration.
- [ ] Keyframes were approved against the story bible before any
      final render.
- [ ] The delivered file itself was inspected (frames + transcript
      + duration), not just the project timeline.
- [ ] Receipt lists duration, shots, caption check and licences.
