- New `pixel-art` skill (fixes #504): shipped skill at
  `.hukix/skills/pixel-art/SKILL.md` for game-ready sprites, icons
  and tiles at exact pixel sizes (16x16, 32x32, 64x64) —
  silhouette first, detail second, a limited palette with its
  colour count stated and hex values listed, hard edges with no
  anti-aliasing, per-asset rules for sprites/icons/tiles, and
  export at exact size scaled only by integer multiples with
  nearest-neighbour, never blurred. Includes a worked example
  end to end (a 16x16 potion icon drawn pixel by pixel from a
  stated 6-colour-plus-transparent palette), a proof check and a
  when-NOT-to-use section. Registered in `docs/writing-skills.md`
  and asserted by the shipped-examples selftests.
