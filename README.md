# Wandering Heroes of Ogre Gate for Foundry VTT

A Foundry VTT game system for *Wandering Heroes of Ogre Gate* (Bedrock Games).

## Install

In Foundry's setup screen, go to **Game Systems → Install System** and paste this manifest URL:

```
https://github.com/kevinspence97-hue/wandering-heroes-foundry/releases/latest/download/system.json
```

## What's included

- **Martial Hero sheet** for heroes: skills with clickable rank circles, defenses, kung fu disciplines, Qi, Wounds and Imbalance (maximums worked out from Qi), and a second tab for family, money, equipment and kung fu techniques. Click a skill name to roll it.
- **NPC sheet** for villains and pawns: type in statblock numbers directly, with skill and attack lists that roll from a rank dropdown (0d10 to 5d10).
- Token bars for Wounds and Imbalance.

Skill rolls: rank 0 rolls 2d10 and keeps the lowest; rank 1 rolls 1d10; rank 2 and up roll that many d10s and keep the highest. Change `WHOG.rollFormulas` in `module/config.mjs` to adjust.

## NPC macro

`macros/whog-npc-macro.js` creates 15 low-level NPCs on the NPC sheet. In Foundry, create a **Script** macro, paste the file's contents in, and run it as the GM. Running it again skips NPCs that already exist.

## Releasing a new version

1. Bump `version` in `system.json` and update the `download` URL to match.
2. Zip the system files (with `system.json` at the root of the zip) as `wandering-heroes.zip`.
3. Create a GitHub release tagged `v<version>` and attach both `wandering-heroes.zip` and `system.json`.
