import { WHOG } from "./config.mjs";

const { SchemaField, NumberField, StringField, ArrayField } = foundry.data.fields;

const int = (initial = 0, max = null) =>
  new NumberField({ required: true, nullable: false, integer: true, min: 0, max: max ?? undefined, initial });
const str = () => new StringField({ required: true, blank: true, initial: "" });

/** Data model shared by heroes, villains and pawns (the Martial Hero sheet). */
export class CharacterData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const skills = {};
    for (const group of Object.values(WHOG.skillGroups)) {
      for (const sk of group.skills) {
        const fields = { rank: int(0, 3), expertise: str() };
        if (sk.specialty) fields.specialty = str();
        skills[sk.key] = new SchemaField(fields);
      }
    }

    const defenses = {};
    for (const d of WHOG.defenses) defenses[d.key] = new SchemaField({ a: int(0, d.a), b: int(0, d.b) });

    const kungfu = {};
    for (const k of WHOG.kungfu) kungfu[k.key] = int(0, 3);

    const family = { others: str() };
    for (const f of WHOG.family) family[f.key] = str();

    return {
      details: new SchemaField(Object.fromEntries(WHOG.details.map(d => [d.key, str()]))),
      qi: int(1, 6),
      wounds: new SchemaField({ value: int(3) }),
      imbalance: new SchemaField({ value: int(0) }),
      imbalanceRating: int(0),
      skills: new SchemaField(skills),
      defenses: new SchemaField(defenses),
      kungfu: new SchemaField(kungfu),
      family: new SchemaField(family),
      money: new SchemaField({ coins: str(), silver: str(), gold: str(), paper: str() }),
      notes: new SchemaField({
        combatTechniques: str(),
        flaws: str(),
        grudges: str(),
        equipment: str(),
        experience: str(),
        kfNormal: str(),
        kfCounter: str(),
        kfStance: str(),
        kfOther: str()
      })
    };
  }

  prepareDerivedData() {
    this.wounds.max = this.qi * 2 + 1;   // Qi x 2 + 1
    this.imbalance.max = 12 + this.qi;   // 12 + Qi
    for (const d of WHOG.defenses) {
      const def = this.defenses[d.key];
      def.base = d.base;
      def.total = d.base + def.a + def.b;
    }
  }
}

/** Data model for villains and pawns: statblock numbers are typed in directly. */
export class NPCData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const defenses = {};
    for (const d of WHOG.defenses) defenses[d.key] = int(d.base);

    return {
      defenses: new SchemaField(defenses),
      qi: int(0, 6),
      wounds: new SchemaField({ value: int(1), max: int(1) }),
      imbalance: new SchemaField({ value: int(0), max: int(12) }),
      skills: new ArrayField(new SchemaField({ name: str(), rank: int(1, 5), expertise: str() })),
      attacks: new ArrayField(new SchemaField({ name: str(), rank: int(1, 5), damage: str(), notes: str() })),
      notes: new SchemaField({
        description: str(),
        abilities: str(),
        combatTechniques: str(),
        kungfu: str(),
        flaws: str(),
        equipment: str()
      })
    };
  }
}
