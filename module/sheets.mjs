import { WHOG } from "./config.mjs";

const BaseActorSheet = foundry.appv1?.sheets?.ActorSheet ?? ActorSheet;

const escapeHTML = str => String(str ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
}[c]));

const pips = (count, value) => Array.from({ length: count }, (_, i) => ({ value: i + 1, filled: i < value }));

/** The Martial Hero character sheet. */
export class WHOGActorSheet extends BaseActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["whog", "sheet", "actor"],
      width: 980,
      height: 900,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "main" }],
      scrollY: [".tab"]
    });
  }

  get template() {
    return "systems/wandering-heroes/templates/actor-sheet.hbs";
  }

  async getData(options) {
    const context = await super.getData(options);
    const sys = this.actor.system;
    context.system = sys;

    context.details = WHOG.details.map(d => ({ ...d, value: sys.details[d.key] }));

    context.groups = {};
    for (const [gk, group] of Object.entries(WHOG.skillGroups)) {
      context.groups[gk] = {
        label: group.label,
        skills: group.skills.map(sk => {
          const data = sys.skills[sk.key];
          return {
            ...sk,
            path: `system.skills.${sk.key}`,
            rank: data.rank,
            expertise: data.expertise,
            specialtyValue: data.specialty ?? "",
            pips: pips(3, data.rank)
          };
        })
      };
    }

    context.defenses = WHOG.defenses.map(d => {
      const v = sys.defenses[d.key];
      return { ...d, path: `system.defenses.${d.key}`, pipsA: pips(d.a, v.a), pipsB: pips(d.b, v.b), total: v.total };
    });

    context.kungfu = WHOG.kungfu.map(k => ({
      ...k, path: `system.kungfu.${k.key}`, rank: sys.kungfu[k.key], pips: pips(3, sys.kungfu[k.key])
    }));

    context.qiCells = [1, 2, 3, 4, 5, 6].map(n => ({ value: n, active: n === sys.qi }));
    context.family = WHOG.family.map(f => ({ ...f, value: sys.family[f.key] }));
    return context;
  }

  activateListeners(html) {
    super.activateListeners(html);
    const root = html instanceof HTMLElement ? html : html[0];

    // Rolling works for anyone who can see the sheet as an owner.
    if (this.actor.isOwner) {
      root.querySelectorAll(".rollable").forEach(el => el.addEventListener("click", ev => this._onRoll(ev)));
    }
    if (!this.isEditable) return;

    root.querySelectorAll(".pip").forEach(el => el.addEventListener("click", ev => this._onPip(ev)));
    root.querySelectorAll(".qi-cell").forEach(el => el.addEventListener("click", ev => this._onQi(ev)));
  }

  /** Clicking a circle sets the value; clicking the highest filled circle again clears it. */
  async _onPip(event) {
    event.preventDefault();
    const { path, value } = event.currentTarget.dataset;
    const clicked = Number(value);
    const current = Number(foundry.utils.getProperty(this.actor, path)) || 0;
    const next = current === clicked ? clicked - 1 : clicked;
    await this.actor.update({ [path]: next });
  }

  async _onQi(event) {
    event.preventDefault();
    const value = Number(event.currentTarget.dataset.value);
    const qi = this.actor.system.qi === value ? Math.max(value - 1, 0) : value;
    await this.actor.update({ "system.qi": qi });
  }

  async _onRoll(event) {
    event.preventDefault();
    const { path, label } = event.currentTarget.dataset;
    const data = foundry.utils.getProperty(this.actor, path);
    const rank = typeof data === "number" ? data : (data?.rank ?? 0);
    const name = data?.specialty ? `${label}: ${data.specialty}` : label;
    const extra = data?.expertise ? [["Expertise", data.expertise]] : [];
    await rollRank(this.actor, name, rank, extra);
  }
}

/** Roll a skill at the given rank and post it to chat. `extra` is a list of [label, text] lines. */
export async function rollRank(actor, name, rank, extra = []) {
  const formula = WHOG.rollFormulas[rank] ?? "1d10";
  let flavor = `<strong>${escapeHTML(name)}</strong> — Rank ${rank}`;
  for (const [label, text] of extra) {
    if (text) flavor += `<br><em>${escapeHTML(label)}:</em> ${escapeHTML(text)}`;
  }
  const roll = new Roll(formula);
  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor }), flavor });
}

/** Turn {"0": {...}, "1": {...}} from the form back into a real array. */
export function objectToArray(value) {
  if (!value || Array.isArray(value)) return value;
  return Object.keys(value).sort((a, b) => Number(a) - Number(b)).map(k => value[k]);
}

const LIST_FIELDS = ["skills", "attacks"];

/** The simpler sheet for villains and pawns, built around book statblocks. */
export class WHOGNPCSheet extends BaseActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["whog", "sheet", "actor", "npc"],
      width: 720,
      height: 820,
      scrollY: [".npc-body"]
    });
  }

  get template() {
    return "systems/wandering-heroes/templates/npc-sheet.hbs";
  }

  async getData(options) {
    const context = await super.getData(options);
    const sys = this.actor.system;
    context.system = sys;
    context.typeLabel = this.actor.type === "villain" ? "Villain" : "Pawn";
    context.defenses = WHOG.defenses.map(d => ({ ...d, value: sys.defenses[d.key] }));
    const rankOptions = rank => WHOG.rankLabels.map((label, r) => ({ value: r, label, selected: r === rank }));
    context.skills = sys.skills.map((s, i) => ({ ...s, index: i, options: rankOptions(s.rank) }));
    context.attacks = sys.attacks.map((a, i) => ({ ...a, index: i, options: rankOptions(a.rank) }));
    return context;
  }

  /** Keep skill and attack lists as arrays when the form is saved. */
  _getSubmitData(updateData = {}) {
    const data = foundry.utils.expandObject(super._getSubmitData(updateData));
    for (const key of LIST_FIELDS) {
      if (data.system?.[key]) data.system[key] = objectToArray(data.system[key]);
    }
    return data;
  }

  activateListeners(html) {
    super.activateListeners(html);
    const root = html instanceof HTMLElement ? html : html[0];

    if (this.actor.isOwner) {
      root.querySelectorAll(".roll-skill").forEach(el => el.addEventListener("click", ev => {
        ev.preventDefault();
        const s = this.actor.system.skills[Number(ev.currentTarget.dataset.index)];
        if (s) rollRank(this.actor, s.name || "Skill", s.rank, [["Expertise", s.expertise]]);
      }));
      root.querySelectorAll(".roll-attack").forEach(el => el.addEventListener("click", ev => {
        ev.preventDefault();
        const a = this.actor.system.attacks[Number(ev.currentTarget.dataset.index)];
        if (a) rollRank(this.actor, a.name || "Attack", a.rank, [["Damage", a.damage], ["Notes", a.notes]]);
      }));
    }
    if (!this.isEditable) return;

    root.querySelectorAll(".list-add").forEach(el => el.addEventListener("click", ev => {
      ev.preventDefault();
      const key = ev.currentTarget.dataset.list;
      if (!LIST_FIELDS.includes(key)) return;
      const blank = key === "skills"
        ? { name: "", rank: 1, expertise: "" }
        : { name: "", rank: 1, damage: "", notes: "" };
      this.actor.update({ [`system.${key}`]: [...this.actor.system[key].map(e => ({ ...e })), blank] });
    }));
    root.querySelectorAll(".list-delete").forEach(el => el.addEventListener("click", ev => {
      ev.preventDefault();
      const { list, index } = ev.currentTarget.dataset;
      if (!LIST_FIELDS.includes(list)) return;
      const arr = this.actor.system[list].map(e => ({ ...e }));
      arr.splice(Number(index), 1);
      this.actor.update({ [`system.${list}`]: arr });
    }));
  }
}
