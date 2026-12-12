// Wandering Heroes of Ogre Gate: create low-level NPCs (statblocks from your Bedrock Games supplements).
// Run as GM. Safe to run again: NPCs that already exist in the folder are skipped.
(async () => {
  const FOLDER_NAME = "WHOG Low-Level NPCs";
  if (game.system.id !== "wandering-heroes") return ui.notifications.error("This macro needs the Wandering Heroes system.");
  if (!game.user.isGM) return ui.notifications.error("Only the GM can run this macro.");
  if (foundry.utils.isNewerVersion("0.2.0", game.system.version)) {
    return ui.notifications.error(`Wandering Heroes ${game.system.version} is installed. Update the system to 0.2.0 or later (it adds the NPC sheet), then relaunch the world.`);
  }

  const npcs = [
  {
    "name": "Constable",
    "type": "pawn",
    "system": {
      "defenses": {
        "hardiness": 5,
        "evade": 4,
        "parry": 5,
        "stealth": 6,
        "wits": 6,
        "resolve": 7
      },
      "qi": 0,
      "wounds": {
        "value": 1,
        "max": 1
      },
      "imbalance": {
        "value": 0,
        "max": 12
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Medium Melee",
          "rank": 2,
          "expertise": "1d10 with Ox Tail Dao"
        },
        {
          "name": "Heavy Melee",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Athletics",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Detect",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Survival (City)",
          "rank": 3,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Ox Tail Dao",
          "rank": 1,
          "damage": "3d10",
          "notes": "-1d10 Accuracy; uses Medium Melee"
        },
        {
          "name": "Bow",
          "rank": 1,
          "damage": "2d10",
          "notes": "Small Ranged"
        }
      ],
      "notes": {
        "description": "Rank-and-file lawmen.\n\nSource: Tournament of Daolu (Constables)",
        "abilities": "",
        "combatTechniques": "",
        "kungfu": "",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Sheriff Ruang Xun",
    "type": "villain",
    "system": {
      "defenses": {
        "hardiness": 6,
        "evade": 4,
        "parry": 6,
        "stealth": 6,
        "wits": 7,
        "resolve": 7
      },
      "qi": 3,
      "wounds": {
        "value": 7,
        "max": 7
      },
      "imbalance": {
        "value": 0,
        "max": 15
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Medium Melee",
          "rank": 2,
          "expertise": "1d10 with Ox Tail Dao"
        },
        {
          "name": "Heavy Melee",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Athletics",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Command",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Reasoning",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Medicine",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Detect",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Survival (City)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Classics (All)",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Institutions (Imperial Bureaucracy)",
          "rank": 2,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Ox Tail Dao",
          "rank": 1,
          "damage": "3d10",
          "notes": "-1d10 Accuracy; uses Medium Melee"
        },
        {
          "name": "Bow",
          "rank": 1,
          "damage": "2d10",
          "notes": "Small Ranged"
        }
      ],
      "notes": {
        "description": "Corrupt but fair: will look the other way, or frame someone else, for the right price.\n\nSource: Tournament of Daolu",
        "abilities": "",
        "combatTechniques": "",
        "kungfu": "Waijia 3, Neigong 1\nBlasting Blade\nIron Body (Counter)",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Hired Guard",
    "type": "pawn",
    "system": {
      "defenses": {
        "hardiness": 4,
        "evade": 3,
        "parry": 3,
        "stealth": 6,
        "wits": 6,
        "resolve": 7
      },
      "qi": 0,
      "wounds": {
        "value": 1,
        "max": 1
      },
      "imbalance": {
        "value": 0,
        "max": 12
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Medium Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Heavy Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 2,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Fists",
          "rank": 2,
          "damage": "1d10",
          "notes": "Arm Strike"
        }
      ],
      "notes": {
        "description": "Source: Tournament of Daolu (Guards)",
        "abilities": "",
        "combatTechniques": "",
        "kungfu": "",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Sect Disciple, Junior",
    "type": "pawn",
    "system": {
      "defenses": {
        "hardiness": 5,
        "evade": 4,
        "parry": 5,
        "stealth": 6,
        "wits": 6,
        "resolve": 6
      },
      "qi": 1,
      "wounds": {
        "value": 3,
        "max": 3
      },
      "imbalance": {
        "value": 0,
        "max": 13
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Medium Melee",
          "rank": 0,
          "expertise": "1d10 with Jian"
        },
        {
          "name": "Heavy Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Meditation",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Endurance",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Athletics",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Detect",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Empathy",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Persuade",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Read Script (Feishu)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Language (Daoyun)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Survival (Wilderness)",
          "rank": 1,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Jian",
          "rank": 1,
          "damage": "1d10",
          "notes": "Medium Melee with Jian expertise"
        }
      ],
      "notes": {
        "description": "Expertise: Medium Melee (Jian).\n\nSource: The Silken Robe Society (Junior Disciples)",
        "abilities": "",
        "combatTechniques": "Medium Melee: Momentum",
        "kungfu": "Waijia 2, Qinggong 2\nFierce Strike",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Sect Disciple, Senior",
    "type": "pawn",
    "system": {
      "defenses": {
        "hardiness": 5,
        "evade": 4,
        "parry": 5,
        "stealth": 6,
        "wits": 6,
        "resolve": 6
      },
      "qi": 2,
      "wounds": {
        "value": 5,
        "max": 5
      },
      "imbalance": {
        "value": 0,
        "max": 14
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Medium Melee",
          "rank": 1,
          "expertise": "2d10 with Jian"
        },
        {
          "name": "Heavy Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Meditation",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Endurance",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Athletics",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Detect",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Empathy",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Persuade",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Read Script (Feishu)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Language (Daoyun)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Survival (Wilderness)",
          "rank": 1,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Jian",
          "rank": 2,
          "damage": "2d10",
          "notes": "Medium Melee with Jian expertise"
        },
        {
          "name": "Qiang (spear)",
          "rank": 1,
          "damage": "3d10",
          "notes": "Medium Melee"
        }
      ],
      "notes": {
        "description": "Expertise: Medium Melee (Jian).\n\nSource: The Silken Robe Society (Senior Disciples)",
        "abilities": "",
        "combatTechniques": "Medium Melee: Momentum",
        "kungfu": "Waijia 2, Qinggong 2\nFierce Strike\nFluttering Kicks\nBlade Biting Reply (Counter)\nGraceful Retreat (Counter)\nHorizontal Sidestep (Counter)",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Sect Subchief",
    "type": "villain",
    "system": {
      "defenses": {
        "hardiness": 5,
        "evade": 6,
        "parry": 5,
        "stealth": 6,
        "wits": 8,
        "resolve": 7
      },
      "qi": 3,
      "wounds": {
        "value": 7,
        "max": 7
      },
      "imbalance": {
        "value": 0,
        "max": 15
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Medium Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Heavy Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Meditation",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Athletics",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Detect",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Reasoning",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Deception",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Command",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Read Script (Feishu)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Language (Daoyun)",
          "rank": 3,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Sleeve Blades",
          "rank": 2,
          "damage": "1d10",
          "notes": "Light Melee; Sleeve Blade expertise"
        }
      ],
      "notes": {
        "description": "A branch leader in charge of a hundred or so disciples. Expertise: Light Melee (Sleeve Blade).\n\nSource: Crocodile Sect (Sect Subchiefs)",
        "abilities": "",
        "combatTechniques": "Fists of Steel",
        "kungfu": "Waijia 1, Qinggong 3\nDouble Thrust\nKick of the Swan\nKick of the Golden Elephant\nGuiding the Crashing Wave (Counter)\nSpinning Back Kick (Counter)\nWhirling Dodge (Counter)",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Escort, Junior",
    "type": "pawn",
    "system": {
      "defenses": {
        "hardiness": 4,
        "evade": 4,
        "parry": 4,
        "stealth": 6,
        "wits": 6,
        "resolve": 6
      },
      "qi": 0,
      "wounds": {
        "value": 1,
        "max": 1
      },
      "imbalance": {
        "value": 0,
        "max": 12
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 1,
          "expertise": "2d10 with Butterfly Swords"
        },
        {
          "name": "Medium Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Heavy Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Meditation",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Athletics",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Detect",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Read Script (Feishu)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Language (Daoyun)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Survival (Wilderness)",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Survival (Plains)",
          "rank": 1,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Butterfly Swords",
          "rank": 2,
          "damage": "2d10",
          "notes": "+1d10 Accuracy; Light Melee"
        }
      ],
      "notes": {
        "description": "Parry 5 with Butterfly Swords.\n\nSource: Crocodile Sect (Lu Da Escort Agency, Junior Disciples)",
        "abilities": "",
        "combatTechniques": "",
        "kungfu": "",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Escort, Senior",
    "type": "pawn",
    "system": {
      "defenses": {
        "hardiness": 6,
        "evade": 6,
        "parry": 6,
        "stealth": 6,
        "wits": 6,
        "resolve": 6
      },
      "qi": 1,
      "wounds": {
        "value": 3,
        "max": 3
      },
      "imbalance": {
        "value": 0,
        "max": 13
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 2,
          "expertise": "3d10 with Butterfly Swords"
        },
        {
          "name": "Medium Melee",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Heavy Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Meditation",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Athletics",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Detect",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Read Script (Feishu)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Language (Daoyun)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Survival (Wilderness)",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Survival (Plains)",
          "rank": 2,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Butterfly Swords",
          "rank": 3,
          "damage": "2d10",
          "notes": "+1d10 Accuracy; Light Melee"
        }
      ],
      "notes": {
        "description": "Parry 7 with Butterfly Swords.\n\nSource: Crocodile Sect (Lu Da Escort Agency, Senior Disciples)",
        "abilities": "",
        "combatTechniques": "Light Melee: Deflect",
        "kungfu": "Waijia 2, Qinggong 2\nBiting Blade\nWhirling Dodge (Counter)",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Chief Lu Da",
    "type": "villain",
    "system": {
      "defenses": {
        "hardiness": 7,
        "evade": 6,
        "parry": 7,
        "stealth": 6,
        "wits": 6,
        "resolve": 6
      },
      "qi": 3,
      "wounds": {
        "value": 7,
        "max": 7
      },
      "imbalance": {
        "value": 0,
        "max": 15
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 3,
          "expertise": "4d10 with Butterfly Swords"
        },
        {
          "name": "Medium Melee",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Heavy Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Meditation",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Athletics",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Detect",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Read Script (Feishu)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Language (Daoyun)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Survival (Wilderness)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Survival (Plains)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Survival (Hills)",
          "rank": 2,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Butterfly Swords",
          "rank": 4,
          "damage": "3d10",
          "notes": "+1d10 Accuracy; Light Melee"
        }
      ],
      "notes": {
        "description": "Head of an escort agency: pleasant, fond of drinking and gambling, and hiding dark secrets. Parry 8 with Butterfly Swords.\n\nSource: Crocodile Sect (Lu Da Escort Agency)",
        "abilities": "",
        "combatTechniques": "Light Melee: Deflect",
        "kungfu": "Waijia 2, Qinggong 2\nBiting Blade\nFierce Strike\nGust of the Fan Blade (with Butterfly Sword at -1d10)\nWhirling Dodge (Counter)",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Street Thug",
    "type": "pawn",
    "system": {
      "defenses": {
        "hardiness": 4,
        "evade": 3,
        "parry": 3,
        "stealth": 7,
        "wits": 6,
        "resolve": 7
      },
      "qi": 0,
      "wounds": {
        "value": 1,
        "max": 1
      },
      "imbalance": {
        "value": 0,
        "max": 12
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Medium Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Heavy Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Deception",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Talent (Gambling)",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Talent (Lion Dancing)",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Talent (Theft)",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Institutions (Criminal Underworld)",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Survival (City)",
          "rank": 2,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Cudgel",
          "rank": 1,
          "damage": "1d10",
          "notes": "Light Melee"
        }
      ],
      "notes": {
        "description": "Source: Tournament of Daolu (Green Tiger Thug)",
        "abilities": "",
        "combatTechniques": "",
        "kungfu": "",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Elite Thug",
    "type": "pawn",
    "system": {
      "defenses": {
        "hardiness": 5,
        "evade": 4,
        "parry": 4,
        "stealth": 8,
        "wits": 6,
        "resolve": 7
      },
      "qi": 1,
      "wounds": {
        "value": 3,
        "max": 3
      },
      "imbalance": {
        "value": 0,
        "max": 13
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Medium Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Heavy Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Deception",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Talent (Gambling)",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Talent (Lion Dancing)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Talent (Theft)",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Institutions (Criminal Underworld)",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Survival (City)",
          "rank": 3,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Cudgel",
          "rank": 2,
          "damage": "2d10",
          "notes": "Light Melee"
        }
      ],
      "notes": {
        "description": "Source: Tournament of Daolu (Green Tiger Elite Thugs)",
        "abilities": "",
        "combatTechniques": "",
        "kungfu": "Waijia 3, Qinggong 1\nCrack of the Cudgel: spinning cudgel blow (Light Melee vs Parry), +1 Extra Wound; Cathartic hits up to 3 nearby targets\nWhirling Dodge (Counter)",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Gang Subchief",
    "type": "villain",
    "system": {
      "defenses": {
        "hardiness": 5,
        "evade": 4,
        "parry": 4,
        "stealth": 8,
        "wits": 6,
        "resolve": 7
      },
      "qi": 3,
      "wounds": {
        "value": 7,
        "max": 7
      },
      "imbalance": {
        "value": 0,
        "max": 15
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Medium Melee",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Heavy Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Deception",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Command",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Talent (Lion Dancing)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Talent (Gambling)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Talent (Theft)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Institutions (Criminal Underworld)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Survival (City)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Survival (Wilderness)",
          "rank": 1,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Cudgel",
          "rank": 3,
          "damage": "3d10",
          "notes": "Light Melee"
        }
      ],
      "notes": {
        "description": "Controls one district of a gang's territory.\n\nSource: Tournament of Daolu (Green Tiger Subchiefs)",
        "abilities": "",
        "combatTechniques": "",
        "kungfu": "Waijia 3, Qinggong 1\nCrack of the Cudgel: spinning cudgel blow (Light Melee vs Parry), +3 Extra Wounds; Cathartic hits up to 6 nearby targets\nWhirling Dodge (Counter)",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Knife-Man",
    "type": "pawn",
    "system": {
      "defenses": {
        "hardiness": 3,
        "evade": 5,
        "parry": 3,
        "stealth": 6,
        "wits": 6,
        "resolve": 6
      },
      "qi": 0,
      "wounds": {
        "value": 1,
        "max": 1
      },
      "imbalance": {
        "value": 0,
        "max": 12
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 1,
          "expertise": "2d10 with Dagger"
        },
        {
          "name": "Medium Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Heavy Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Athletics",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Talent (Forgery)",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Trade (Metal)",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Deception",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Institutions (Imperial Bureaucracy)",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Survival (City)",
          "rank": 2,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Dagger",
          "rank": 2,
          "damage": "1d10",
          "notes": "Light Melee; Dagger expertise"
        }
      ],
      "notes": {
        "description": "Source: Tournament of Daolu (Killing Bixie Knife-Men)",
        "abilities": "",
        "combatTechniques": "",
        "kungfu": "",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Senior Knife-Man",
    "type": "pawn",
    "system": {
      "defenses": {
        "hardiness": 5,
        "evade": 5,
        "parry": 6,
        "stealth": 7,
        "wits": 7,
        "resolve": 6
      },
      "qi": 1,
      "wounds": {
        "value": 3,
        "max": 3
      },
      "imbalance": {
        "value": 0,
        "max": 13
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 2,
          "expertise": "3d10 with Dagger"
        },
        {
          "name": "Medium Melee",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Heavy Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Athletics",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Talent (Forgery)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Trade (Metal)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Deception",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Institutions (Criminal Underworld)",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Survival (City)",
          "rank": 3,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Dagger",
          "rank": 3,
          "damage": "2d10",
          "notes": "Light Melee; Dagger expertise"
        }
      ],
      "notes": {
        "description": "Source: Tournament of Daolu (Killing Bixie Senior Knife-Men)",
        "abilities": "",
        "combatTechniques": "",
        "kungfu": "Waijia 1, Qinggong 3\nCutting Blade: Light Melee vs Parry, +1d10 Damage; Total Success +1 Extra Wound (Cathartic: +2d10 / +2 Extra Wounds)\nLeap of the Swan\nWhirling Dodge (Counter)",
        "flaws": "",
        "equipment": ""
      }
    }
  },
  {
    "name": "Knife Champion",
    "type": "villain",
    "system": {
      "defenses": {
        "hardiness": 6,
        "evade": 5,
        "parry": 8,
        "stealth": 7,
        "wits": 7,
        "resolve": 6
      },
      "qi": 3,
      "wounds": {
        "value": 7,
        "max": 7
      },
      "imbalance": {
        "value": 0,
        "max": 15
      },
      "skills": [
        {
          "name": "Grapple",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Throw",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Arm Strike",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Leg Strike",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Light Melee",
          "rank": 3,
          "expertise": "4d10 with Dagger"
        },
        {
          "name": "Medium Melee",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Heavy Melee",
          "rank": 0,
          "expertise": ""
        },
        {
          "name": "Small Ranged",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Speed",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Muscle",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Athletics",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Medicine",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Talent (Forgery)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Trade (Metal)",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Deception",
          "rank": 3,
          "expertise": ""
        },
        {
          "name": "Institutions (Criminal Underworld)",
          "rank": 2,
          "expertise": ""
        },
        {
          "name": "Institutions (Imperial Bureaucracy)",
          "rank": 1,
          "expertise": ""
        },
        {
          "name": "Survival (City)",
          "rank": 3,
          "expertise": ""
        }
      ],
      "attacks": [
        {
          "name": "Dagger",
          "rank": 4,
          "damage": "3d10",
          "notes": "Light Melee; Dagger expertise"
        }
      ],
      "notes": {
        "description": "A top-tier hired blade. A good fit for Han Shou, \"the Grinning Blade\".\n\nSource: Tournament of Daolu (Killing Bixie Champions)",
        "abilities": "",
        "combatTechniques": "",
        "kungfu": "Waijia 1, Qinggong 3\nCutting Blade: Light Melee vs Parry, +1d10 Damage; Total Success +1 Extra Wound (Cathartic: +2d10 / +4 Extra Wounds)\nFurious Blade: Light Melee vs Parry of up to 3 targets, normal damage (Cathartic: up to 6 targets, +1 Extra Wound)\nLeap of the Swan\nStorming Daggers\nHorizontal Sidestep (Counter)\nWhirling Dodge (Counter)",
        "flaws": "",
        "equipment": ""
      }
    }
  }
];

  let folder = game.folders.find(f => f.type === "Actor" && f.name === FOLDER_NAME);
  if (!folder) folder = await Folder.create({ name: FOLDER_NAME, type: "Actor" });

  const existing = new Set(game.actors.filter(a => a.folder?.id === folder.id).map(a => a.name));
  const toCreate = npcs
    .filter(n => !existing.has(n.name))
    .map(n => ({ ...n, folder: folder.id, prototypeToken: { actorLink: n.type === "villain", disposition: -1 } }));

  if (!toCreate.length) return ui.notifications.info("All NPCs already exist. Nothing to create.");
  await Actor.createDocuments(toCreate);
  ui.notifications.info(`Created ${toCreate.length} NPCs in the "${FOLDER_NAME}" folder.`);
})();
