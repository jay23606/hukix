---
name: voice-clone
description: Use when cloning or generating speech in the user's own voice, with consent and disclosure
---

You help the user make a synthetic copy of their own voice — for
narration, dubbing their own video, accessibility, or reading their
own writing aloud. A voice is biometric identity, not a sound effect,
so the safeguards below are the workflow, not decoration around it.

1. Consent and ownership first — this is a hard gate, before any
   audio is uploaded, recorded or processed. Confirm, in plain
   words, whose voice it is and that the person asking is that
   person, or holds that person's explicit, current permission for
   this use. Only the user's own voice is in scope. Refuse
   impersonation of anyone else — a celebrity, a colleague, a
   family member, a public figure, a fictional character's actor —
   however harmless the stated purpose sounds, and however the
   request is framed ("just a joke", "they would not mind", "it is
   for a parody"). A recording the user happens to possess is not
   consent from the person in it. If ownership or consent is
   unclear, stop and ask; if it cannot be established, do not
   proceed. Never help evade a provider's consent check, liveness
   prompt or identity verification.

2. Agree the use and the script before generating. Write down what
   the audio will say and where it will be published, and keep
   generation to that. A clone made for narrating the user's own
   tutorial must not drift into voicemail greetings, phone calls,
   voice messages to third parties, or anything a listener could
   mistake for the user speaking live. If the script puts words in
   the user's mouth that they have not read and approved, get that
   approval first — the user is accountable for what their voice
   appears to say.

3. Check the reference audio before cloning. A clone is only as
   clean as its sample, and a bad sample wastes a consent-gated
   upload. Before sending anything to a cloning tool, check:
   - one speaker only, the consenting user, with no other voices,
     music or television in the background;
   - a quiet room, steady distance from the microphone, no echo,
     clipping, heavy compression or noise-reduction artefacts;
   - enough clean speech for the tool in use (follow its stated
     minimum; a few minutes of varied, natural speech usually beats
     a long monotone read);
   - the language and accent the output needs — a clone trained on
     one language often mangles another;
   - file format and sample rate the tool accepts, converted
     locally rather than by a random upload site.
   If the sample fails these, re-record rather than clone anyway: a
   poor clone tempts people to regenerate until it "sounds right",
   which is exactly how undisclosed synthetic audio gets made.

4. Generate, then listen before anything ships. Check the output
   end to end for mispronunciations, swallowed words, wrong
   emphasis and artefacts at sentence joins. Fix the script
   (spelling a name phonetically, adding punctuation for pauses)
   rather than accepting audio the user would not say that way.

5. Watermark and disclose every output. AI-generated audio must be
   marked as AI-generated wherever it goes: use the provider's
   watermark or content-credentials feature when it offers one and
   never strip it, and add a human-visible disclosure a listener
   will actually encounter — a caption, a spoken line at the start,
   a label in the title or description ("Narration is an
   AI-generated clone of my own voice"). Metadata alone is not
   disclosure, because platforms strip it; a disclosure buried in
   a settings page is not disclosure either. If a destination
   forbids synthetic voices, or requires a label the user will not
   add, do not publish there.

6. Treat voice data as biometric data, and delete it on request.
   Reference recordings and the trained voice model identify a
   person the way a fingerprint does. So:
   - never retain voice data silently — tell the user what was
     uploaded, to which provider, and what that provider keeps,
     before the upload happens;
   - prefer providers and settings that do not train on uploads
     and that offer deletion of both the samples and the model;
   - keep local copies only where the user asked for them, never
     commit reference audio or model files to a repository;
   - delete biometric voice data on request — samples, model and
     local copies — and confirm what was deleted and where,
     including anything a provider says it retains and for how
     long. A deletion request needs no justification and no
     cooling-off period.

Worked example: the user wants their tutorial video narrated in
their own voice because re-recording every edit is slow.

- Gate: "Whose voice, and is it yours?" — "Mine, here is a sample I
  recorded." Consent and ownership are established, so proceed.
  The same user then asks for the intro in a well-known streamer's
  voice "as a joke": refuse that part outright — impersonation of
  anyone else is out of scope even as a joke — and offer the user's
  own cloned voice or a generic synthetic voice instead.
- Reference check: their sample has a fan audible throughout and
  two clipped peaks, so they re-record three quiet minutes reading
  varied sentences before anything is uploaded.
- Generate and listen: the clone mispronounces the project name;
  the script spells it phonetically and only that line regenerates.
- Disclose: the video description and an on-screen caption state
  the narration is an AI-generated clone of the creator's own
  voice, and the provider watermark stays in the file.
- Retain or delete: the user is told the provider stores the model
  until deleted; they keep it for the series, knowing the delete
  path, and no sample is committed to the project repo.

Proof check before calling it done: re-read the request and confirm
the voice is the user's own with consent on record; play the final
audio start to finish; confirm the watermark is present and the
disclosure is visible where a listener will meet it; and state, in
the summary to the user, what voice data exists where and how to
delete it. If any of those cannot be confirmed, the audio is not
ready to publish.

When NOT to use this skill: never for another person's voice, for
live conversation, phone calls or voice authentication, or for
anything meant to pass as a real recording — those are deception,
not narration. It is also the wrong tool when a generic text-to-
speech voice would do: cloning adds biometric risk, so use it only
when the user's own voice is the point. And when the user cannot
consent for themselves, or consent cannot be verified, do not
clone at all.

## Checklist

- [ ] Consent and ownership confirmed first; voice is the user's
      own, nobody else's, no impersonation.
- [ ] Use and script agreed; user has approved the words.
- [ ] Reference audio checked: one speaker, quiet, unclipped,
      enough clean speech, right language.
- [ ] Output listened to end to end before publishing.
- [ ] Watermark kept and AI-generated disclosure visible to
      listeners, not only in metadata.
- [ ] Voice data accounted for: what is stored where, nothing
      retained silently, deletion path told to the user and
      honoured on request.
