import { WHOG } from "./module/config.mjs";
import { CharacterData, NPCData } from "./module/data-models.mjs";
import { WHOGActorSheet, WHOGNPCSheet } from "./module/sheets.mjs";

Hooks.once("init", () => {
  console.log("Wandering Heroes | Initializing system");
  CONFIG.WHOG = WHOG;

  // Heroes use the Martial Hero sheet; villains and pawns use the statblock-style NPC sheet.
  CONFIG.Actor.dataModels.hero = CharacterData;
  CONFIG.Actor.dataModels.villain = NPCData;
  CONFIG.Actor.dataModels.pawn = NPCData;

  CONFIG.Combat.initiative = { formula: "1d10", decimals: 0 };

  const Actors = foundry.documents?.collections?.Actors ?? globalThis.Actors;
  const CoreActorSheet = foundry.appv1?.sheets?.ActorSheet ?? globalThis.ActorSheet;
  Actors.unregisterSheet("core", CoreActorSheet);
  Actors.registerSheet("wandering-heroes", WHOGActorSheet, {
    types: ["hero"],
    makeDefault: true,
    label: "Martial Hero Sheet"
  });
  Actors.registerSheet("wandering-heroes", WHOGNPCSheet, {
    types: ["villain", "pawn"],
    makeDefault: true,
    label: "NPC Sheet"
  });
});
