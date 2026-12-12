/**
 * Wandering Heroes of Ogre Gate — system configuration.
 * Skill lists and defenses mirror the Martial Hero character sheet.
 */
export const WHOG = {};

/**
 * Dice rolled for a skill, indexed by rank (0–3).
 * Rank 0: roll 2d10, keep lowest. Rank 1: 1d10. Rank 2+: roll that many d10s, keep highest.
 * Statblocks write rank 0 as "0d10". Heroes go up to rank 3; NPCs up to 5.
 * Edit these strings if your table plays it differently.
 */
WHOG.rollFormulas = ["2d10kl", "1d10", "2d10kh", "3d10kh", "4d10kh", "5d10kh"];

/** How each rank is shown in the NPC sheet's dropdowns. */
WHOG.rankLabels = ["0d10", "1d10", "2d10", "3d10", "4d10", "5d10"];

const s = (key, label, specialty = false) => ({ key, label, specialty });

WHOG.details = [
  { key: "martialName", label: "Martial Name" },
  { key: "nickname", label: "Nickname" },
  { key: "sifu", label: "Sifu" },
  { key: "player", label: "Player" },
  { key: "heightWeight", label: "Ht. / Wt." },
  { key: "sex", label: "Sex" },
  { key: "titles", label: "Title(s)" },
  { key: "campaign", label: "Campaign" },
  { key: "homeland", label: "Homeland/Clan" },
  { key: "sect", label: "Sect" },
  { key: "occupation", label: "Occupation" },
  { key: "family", label: "Family" },
  { key: "reputation", label: "Reputation" },
  { key: "age", label: "Age" }
];

WHOG.skillGroups = {
  combat: {
    label: "Combat",
    skills: [
      s("armStrike", "Arm Strike"),
      s("legStrike", "Leg Strike"),
      s("grapple", "Grapple"),
      s("throw", "Throw"),
      s("lightMelee", "Light Melee"),
      s("mediumMelee", "Medium Melee"),
      s("heavyMelee", "Heavy Melee"),
      s("smallRanged", "Small Ranged"),
      s("largeRanged", "Large Ranged")
    ]
  },
  specialist: {
    label: "Specialist",
    skills: [
      s("medicine", "Medicine"),
      s("divination", "Divination"),
      s("meditation", "Meditation"),
      s("talent1", "Talent", true),
      s("talent2", "Talent", true),
      s("trade1", "Trade", true),
      s("trade2", "Trade", true),
      s("survival1", "Survival", true),
      s("survival2", "Survival", true),
      s("ritual1", "Ritual", true),
      s("ritual2", "Ritual", true),
      s("ritual3", "Ritual", true)
    ]
  },
  mental: {
    label: "Mental",
    skills: [
      s("command", "Command"),
      s("persuade", "Persuade"),
      s("deception", "Deception"),
      s("empathy", "Empathy"),
      s("reasoning", "Reasoning"),
      s("detect", "Detect")
    ]
  },
  physical: {
    label: "Physical",
    skills: [
      s("athletics", "Athletics"),
      s("swim", "Swim"),
      s("speed", "Speed"),
      s("muscle", "Muscle"),
      s("endurance", "Endurance"),
      s("ride", "Ride", true),
      s("sail", "Sail", true)
    ]
  },
  knowledge: {
    label: "Knowledge",
    skills: [
      s("history1", "History", true),
      s("history2", "History", true),
      s("creatures1", "Creatures", true),
      s("creatures2", "Creatures", true),
      s("places1", "Places/Cultures", true),
      s("places2", "Places/Cultures", true),
      s("martialDisc1", "Martial Disc.", true),
      s("martialDisc2", "Martial Disc.", true),
      s("institutions1", "Institutions", true),
      s("institutions2", "Institutions", true),
      s("language1", "Language", true),
      s("language2", "Language", true),
      s("readScript1", "Read Script", true),
      s("readScript2", "Read Script", true),
      s("religion1", "Religion/Gods", true),
      s("religion2", "Religion/Gods", true),
      s("classics1", "Classics", true),
      s("classics2", "Classics", true)
    ]
  }
};

/** Defenses: base value + first row of circles (a) + second row of circles (b). */
WHOG.defenses = [
  { key: "hardiness", label: "Hardiness", base: 3, a: 3, b: 4 },
  { key: "parry", label: "Parry", base: 3, a: 3, b: 4 },
  { key: "evade", label: "Evade", base: 3, a: 3, b: 4 },
  { key: "stealth", label: "Stealth", base: 6, a: 3, b: 1 },
  { key: "wits", label: "Wits", base: 6, a: 3, b: 1 },
  { key: "resolve", label: "Resolve", base: 6, a: 3, b: 1 }
];

/** The four kung fu disciplines from the wheel. */
WHOG.kungfu = [
  { key: "waijia", label: "Waijia", sub: "External" },
  { key: "neigong", label: "Neigong", sub: "Internal" },
  { key: "qinggong", label: "Qinggong", sub: "Lightness" },
  { key: "dianxue", label: "Dianxue", sub: "Acupoint" }
];

WHOG.family = [
  { key: "siblings", label: "No. Siblings" },
  { key: "birthOrder", label: "Birth Order" },
  { key: "mother", label: "Mother" },
  { key: "father", label: "Father" },
  { key: "sisters", label: "Sister(s)" },
  { key: "brothers", label: "Brother(s)" },
  { key: "sworn", label: "Sworn Family" }
];
