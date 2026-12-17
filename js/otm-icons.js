"use strict";

/*
========================
        OTM ICONS
========================
*/

// Local: this copy's own icons, so new ones show up before they are pushed. Anywhere else: icons pushed to GitHub
// Checks the address, as the live site doesn't set `IS_DEPLOYED`, and its "/img/" serves the 5etools images, which lack these icons
const OTM_IS_LOCAL = !globalThis.IS_DEPLOYED && /^(?:|localhost|\[::1\]|(?:127|10|192\.168)\.[\d.]+)$/.test(location.hostname);
const OTM_ICON_ROOT = OTM_IS_LOCAL
	? new URL("../img/assets/icons/", document.currentScript.src).href
	: "https://raw.githubusercontent.com/ryanfp/otm.5etools/main/img/assets/icons/";

// Tag page -> icon file prefix
const OTM_ICON_CATEGORIES = {
	"conditionsdiseases.html": "condition",
	"skill": "skill",
    "variantrules.html": "variantrule",
    "spells.html": "spell",
    "actions.html": "action",
	"recharge": "recharge",
	
};

// Untagged stat labels (bold text or section header, without ":") -> icon name, or a function of the text after the label
const OTM_ICON_LABELS = {
	"Actions": "variantrule-action",
	"Armor Class": "variantrule-armor_class",
	"AC": "variantrule-armor_class",
	"Bonus Actions": "variantrule-bonus_action",
	"Hit Points": "variantrule-hit_points",
	"HP": "variantrule-hit_points",
	"Speed": "variantrule-speed",
	"Saving Throws": "variantrule-saving_throw",
	"Skills": "variantrule-skill",
	"Senses": "variantrule-senses",
	"Range": "range",
	"Reactions": "variantrule-reaction",
	"Duration": "duration",
	"Legendary Actions": "variantrule-legendary_action",
	"Casting Time": value => value.includes("bonus action") ? "variantrule-bonus_action" : value.includes("reaction") ? "variantrule-reaction" : value.includes("action") ? "variantrule-action" : "",
};

// Labels whose icon goes after the label, in front of its value ("Casting Time: [icon] Action")
const OTM_ICON_LABELS_BEFORE_VALUE = new Set(["Casting Time", "Range", "Duration"]);

// Icon files without suffix in OTM_ICON_ROOT
const OTM_ICON_FILES = new Set(
	[
        // actions
        "action-opportunity_attack",


		// #region ---- conditions ---- 
		"condition-alert",
		"condition-asleep",
		"condition-baned",
		"condition-bleeding",
		"condition-blessed",
		"condition-blinded",
		"condition-bloodied",
		"condition-burning",
		"condition-charmed",
		"condition-concentration",
		"condition-confused",
		"condition-corroded",
		"condition-dazed",
		"condition-dead",
		"condition-deafened",
		"condition-disrupted",
		"condition-distracted",
		"condition-downed",
		"condition-exposed",
		"condition-fatigue",
		"condition-frenzied",
		"condition-frightened",
		"condition-frostbite",
		"condition-frozen",
		"condition-goaded_attacker",
		"condition-goaded_target",
		"condition-grappled",
		"condition-hastened",
		"condition-helpless",
		"condition-hidden",
		"condition-immobilized",
		"condition-incapacitated",
		"condition-invisible",
		"condition-maimed",
		"condition-paralyzed",
		"condition-petrified",
		"condition-poisoned",
		"condition-prone",
		"condition-rattled",
		"condition-reckless",
		"condition-restrained",
		"condition-shocked",
		"condition-silenced",
		"condition-slowed",
		"condition-strife",
		"condition-stupefied",
		"condition-surprised",
		"condition-unconscious",
		"condition-weakened",
		"condition-wet",
		"condition-withered",
		"condition-wounded_1",
		// #endregion conditions

		// #region ---- skills ---- 
		"skill-acrobatics",
		"skill-animal_handling",
		"skill-arcana",
		"skill-athletics",
		"skill-culture",
		"skill-deception",
		"skill-engineering",
		"skill-history",
		"skill-insight",
		"skill-intimidation",
		"skill-investigation",
		"skill-medicine",
		"skill-nature",
		"skill-perception",
		"skill-performance",
		"skill-persuasion",
		"skill-religion",
		"skill-sleight_of_hand",
		"skill-stealth",
		"skill-streetwise",
		"skill-survival",
		// #endregion skills

		// #region ---- variant rules ---- 
		"variantrule-action",
		"variantrule-advantage",
		"variantrule-area_of_effect",
		"variantrule-armor_class",
		"variantrule-armor_class_statblock",
		"variantrule-attack_roll",
		"variantrule-attitude-annoyed",
		"variantrule-attitude-friendly",
		"variantrule-attitude-hostile",
		"variantrule-attitude-neutral",
		"variantrule-attitude-polite",
		"variantrule-bane_dice",
		"variantrule-bonus_action",
		"variantrule-boon_dice",
		"variantrule-critical_failure",
		"variantrule-critical_hit",
		"variantrule-critical_success",
		"variantrule-difficult_terrain",
		"variantrule-disadvantage",
		"variantrule-downtime",
		"variantrule-duality_roll",
		"variantrule-heroic_inspiration",
		"variantrule-hit_points",
		"variantrule-initiative",
		"variantrule-legendary_action",
		"variantrule-legendary_resistance",
		"variantrule-light-bright_light",
		"variantrule-light-darkness",
		"variantrule-light-dim_light",
		"variantrule-proficiency_bonus",
		"variantrule-reaction",
		"variantrule-resting",
		"variantrule-ritual",
		"variantrule-saving_throw",
		"variantrule-speed",
		"variantrule-target",
		"variantrule-temp_hp",
		"variantrule-toughness_greater",
		"variantrule-toughness_lesser",
		"variantrule-toughness_medium",
		"variantrule-visibility-clear",
		"variantrule-visibility-heavily_obscured",
		"variantrule-visibility-lightly_obscured",
		// #endregion variant rules

		// #region ---- dice ---- 
		"roll-dice_d4",
		"roll-dice_d6",
		"roll-dice_d8",
		"roll-dice_d10",
		"roll-dice_d12",
		"roll-dice_d20",
		// #endregion  dice

		// #region ---- resources ---- 
		"resource-exploit_die",
		// #endregion resources

		// #region ---- dmg types ----
		"dmg-type_elemental-acid",
		"dmg-type_elemental-cold",
		"dmg-type_elemental-fire",
		"dmg-type_elemental-force",
		"dmg-type_elemental-lightning",
		"dmg-type_elemental-necrotic",
		"dmg-type_elemental-poison",
		"dmg-type_elemental-psychic",
		"dmg-type_elemental-radiant",
		"dmg-type_elemental-thunder",
		"dmg-type_physical-bludgeoning",
		"dmg-type_physical-piercing",
		"dmg-type_physical-slashing",
		"dmg-type_healing",
		// #endregion dmg types

		// #region ---- dmg immunity ----
		"dmg-immunity_elemental-acid",
		"dmg-immunity_elemental-cold",
		"dmg-immunity_elemental-fire",
		"dmg-immunity_elemental-force",
		"dmg-immunity_elemental-lightning",
		"dmg-immunity_elemental-necrotic",
		"dmg-immunity_elemental-poison",
		"dmg-immunity_elemental-psychic",
		"dmg-immunity_elemental-radiant",
		"dmg-immunity_elemental-thunder",
		"dmg-immunity_physical-bludgeoning",
		"dmg-immunity_physical-piercing",
		"dmg-immunity_physical-slashing",
		 // #endregion dmg immunity

		// #region ---- dmg susceptibility ----
		"dmg-susceptibility_elemental-acid",
		"dmg-susceptibility_elemental-cold",
		"dmg-susceptibility_elemental-fire",
		"dmg-susceptibility_elemental-force",
		"dmg-susceptibility_elemental-lightning",
		"dmg-susceptibility_elemental-necrotic",
		"dmg-susceptibility_elemental-poison",
		"dmg-susceptibility_elemental-psychic",
		"dmg-susceptibility_elemental-radiant",
		"dmg-susceptibility_elemental-thunder",
		"dmg-susceptibility_physical-bludgeoning",
		"dmg-susceptibility_physical-piercing",
		"dmg-susceptibility_physical-slashing",
		"dmg-susceptibility_mod-blue_up",
		"dmg-susceptibility_mod-red_down",
		"dmg-susceptibility_mod-white_down",
		"dmg-susceptibility_mod-white_up",
		// #endregion susceptibility

		// #region ---- standalone ----
		"spell",
		"recharge",
		"range",
		"duration"
		//#endregion standalone
	],
);

// Icon name ("condition-wounded") or whole category ("action") -> icon name to use instead
// Names are the entry's name in lowercase, with "_" for spaces/punctuation ("Bane Die" -> "variantrule-bane_die")
const OTM_ICON_ALIASES = {
	"condition-wounded": "condition-wounded_1",
	"condition-goaded": "condition-goaded_attacker",
	"variantrule-bane_die": "variantrule-bane_dice",
	"variantrule-boon_die": "variantrule-boon_dice",
	"variantrule-temporary_hit_points": "variantrule-temp_hp",
	"variantrule-proficiency": "variantrule-proficiency_bonus",
	"variantrule-short_rest": "variantrule-resting",
	"variantrule-long_rest": "variantrule-resting",
	"variantrule-heavily_obscured": "variantrule-visibility-heavily_obscured",
	"variantrule-lightly_obscured": "variantrule-visibility-lightly_obscured",
	"variantrule-cone": "variantrule-area_of_effect",
	"variantrule-cube": "variantrule-area_of_effect",
	"variantrule-cylinder": "variantrule-area_of_effect",
	"variantrule-emanation": "variantrule-area_of_effect",
	"variantrule-line": "variantrule-area_of_effect",
	"variantrule-sphere": "variantrule-area_of_effect",
	"variantrule-fly_speed": "variantrule-speed",
	"variantrule-swim_speed": "variantrule-speed",
	"variantrule-burrow_speed": "variantrule-speed",
	"variantrule-climb_speed": "variantrule-speed",
	"spell": "spell",
	"variantrule-bright_light": "variantrule-light-bright_light",
	"variantrule-darkness": "variantrule-light-darkness",
	"variantrule-dim_light": "variantrule-light-dim_light",
	"variantrule-annoyed": "variantrule-attitude-annoyed",
	"variantrule-friendly": "variantrule-attitude-friendly",
	"variantrule-hostile": "variantrule-attitude-hostile",
	"variantrule-indifferent": "variantrule-attitude-neutral",
	"variantrule-polite": "variantrule-attitude-polite",
	"variantrule-d20_test": "roll-dice_d20",
	"variantrule-ability_check": "roll-dice_d20",
};


const otmIconUrls = new Map();

// Returns the icon URL for an icon name, or "" when there is no file for it
const otmGetIconUrl = (key, category) => {
	if (!otmIconUrls.has(key)) {
		const file = OTM_ICON_ALIASES[key] ?? (OTM_ICON_FILES.has(key) ? key : OTM_ICON_ALIASES[category]);
		otmIconUrls.set(key, OTM_ICON_FILES.has(file) ? `${OTM_ICON_ROOT}${file}.png` : "");
	}
	return otmIconUrls.get(key);
};

// nameEncoded is URL-encoded like 5etools hashes; returns "" when there is no icon
// The marker's value is the entry's page (e.g. data-otm-icon-title="actions.html"), so CSS can style icons per page
const otmGetTagIconAttributes = (page, nameEncoded, marker) => {
	const category = OTM_ICON_CATEGORIES[page];
	const url = category && otmGetIconUrl(`${category}-${nameEncoded.replace(/%5b.*?%5d/g, "").replace(/(?:%[0-9a-f]{2}|[^a-z0-9])+/g, "_").replace(/^_|_$/g, "")}`, category);
	return url ? `${marker}="${page}" style="--otm-icon: url('${url}')"` : "";
};

// Wraps a 5etools function so fnAddIcon can edit its output
const otmPatch = (obj, fnName, fnAddIcon) => {
	const fnOriginal = obj[fnName];
	// Keeps helpers stored on the original function, e.g. `Renderer.getRollableEntryDice._getPtRoll`
	obj[fnName] = Object.assign(function (...args) { return fnAddIcon(fnOriginal.apply(this, args), ...args); }, fnOriginal);
};

otmPatch(Renderer.hover, "getHoverElementAttributes", (attributes, {page, hash}) => `${attributes} ${otmGetTagIconAttributes(page, hash.split("_")[0], "data-otm-icon")}`);
otmPatch(Renderer.utils, "getNameTr", (html, ent, opts) => html.replace("<th ", `<th ${otmGetTagIconAttributes(opts?.page, ent.name?.toUrlified() ?? "", "data-otm-icon-title")} `));

// Hover-only entries (no page of their own) build their title without a page, so their title icon is added here
// Faux page (as used by the hover link) -> its renderer
const OTM_ICON_HOVER_ONLY_RENDERERS = {
	"skill": Renderer.skill,
};

Object.entries(OTM_ICON_HOVER_ONLY_RENDERERS).forEach(([page, renderClass]) => otmPatch(renderClass, "getCompactRenderedString", (html, ent) => html.replace("<th ", `<th ${otmGetTagIconAttributes(page, ent.name?.toUrlified() ?? "", "data-otm-icon-title")} `)));

/*
========================
    DICE, DAMAGE & HEALING
========================
Nothing is tagged in the data: the wording around the dice decides the icon and color.
Colors are set per type in custom-overrides.css, under "Dice, Damage & Healing".
*/

// Damage type -> icon name, without the "dmg-type_"/"dmg-immunity_" prefix
const OTM_DAMAGE_TYPES = {
	"acid": "elemental-acid",
	"bludgeoning": "physical-bludgeoning",
	"cold": "elemental-cold",
	"fire": "elemental-fire",
	"force": "elemental-force",
	"lightning": "elemental-lightning",
	"necrotic": "elemental-necrotic",
	"piercing": "physical-piercing",
	"poison": "elemental-poison",
	"psychic": "elemental-psychic",
	"radiant": "elemental-radiant",
	"slashing": "physical-slashing",
	"thunder": "elemental-thunder",
	"prismatic": "prismatic", // has no icon yet, only its own dice color
};

// Defense -> icon names, "TYPE" being the damage type. With several icons, the first is drawn on top of the others
// Defenses without icons are shown as normal text. Planned: an arrow on top of the type's shield, e.g.
// "resistance": ["dmg-susceptibility_mod-ARROW", "dmg-susceptibility_TYPE"]
const OTM_DEFENSE_ICONS = {
	"immunity": ["dmg-immunity_TYPE"],
	"resistance": [],
	"vulnerability": [],
	"weakness": [],
};

// Stat block label -> defense
const OTM_DEFENSE_LABELS = {
	"immunity": /^(?:damage )?(?:immunities|imm\.)$/i,
	"resistance": /^(?:damage )?(?:resistances|res\.)$/i,
	"vulnerability": /^(?:damage )?(?:vulnerabilities|vuln\.)$/i,
	"weakness": /^(?:damage )?weaknesses$/i,
};

const otmGetDefenseIconNames = (defense, type) => (OTM_DEFENSE_ICONS[defense] ?? []).map(key => key.replace("TYPE", OTM_DAMAGE_TYPES[type.toLowerCase()]));

// CSS value for one or more icons, or "" when one of them has no file
const otmGetIconValue = (...keys) => {
	const urls = keys.map(key => key && otmGetIconUrl(key));
	return urls.every(Boolean) ? urls.map(url => `url('${url}')`).join(", ") : "";
};

const otmGetIconAttributes = (marker, ...keys) => {
	const value = otmGetIconValue(...keys);
	return value ? `data-otm-icon="${marker}" style="--otm-icon: ${value}"` : "";
};

// Makes the dice of physical damage more solid: opacity above 30% is raised to this power. CSS can't do this without an SVG filter
const OTM_DICE_OPACITY_POWERS = {
	"d6": 0.6,
	"d8": 0.66,
	"d10": 0.6,
	"d12": 0.66,
};

document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position: absolute" aria-hidden="true">${Object.entries(OTM_DICE_OPACITY_POWERS).map(([die, power]) => {
	const values = [...new Array(101)].map((_, i) => i <= 30 ? i / 100 : ((i / 100) ** power).toFixed(3));
	return `<filter id="otm-solid-${die}" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncA type="table" tableValues="${values.join(" ")}"/></feComponentTransfer></filter>`;
}).join("")}</svg>`);

// Only dice with their own icon match, so e.g. d3 and d100 get none
const otmGetDieIconName = text => {
	const faces = /d(4|6|8|10|12|20)(?!\d)/i.exec(text ?? "")?.[1];
	return faces ? `roll-dice_d${faces}` : "";
};

// Attack rolls, saves, skill checks and initiative are "d20" rolls; recharge, chance and coin flips have a success threshold
otmPatch(Renderer, "getRollableEntryDice", (html, entry, name, toDisplay) => {
	if (entry.subType === "d20" || entry.successThresh != null) return html;
	const toRoll = typeof entry.toRoll === "string" ? entry.toRoll : Renderer.legacyDiceToString(entry.toRoll);
	// The shown dice come first, as "{@scaledamage 8d6|3-9|1d6}" shows "1d6"
	const attributes = otmGetIconAttributes("dice", otmGetDieIconName(toDisplay) || otmGetDieIconName(toRoll));
	return html.replace("<span ", `<span ${attributes} `);
});

// #region Wording patterns
// Tags and HTML are swapped for two placeholder characters (kind + index) while matching, so patterns only see the text between them
const OTM_KIND_DAMAGE = "\uE000";
const OTM_KIND_DICE = "\uE001";
const OTM_KIND_HIT_POINTS = "\uE002";
const OTM_KIND_DEFENSE = "\uE003";
const OTM_KIND_DC = "\uE004";
const OTM_KIND_TAG = "\uE005";
const OTM_KIND_HTML = "\uE006";
const OTM_INDEX_START = 0xE100;
const OTM_INDEX_END = 0xF8FF;

const OTM_TAG_KINDS = [
	[/^\{@(?:damage|scaledamage) /, OTM_KIND_DAMAGE],
	[/^\{@(?:dice|scaledice|autodice) /, OTM_KIND_DICE],
	[/^\{@variantrule hit points[|}]/i, OTM_KIND_HIT_POINTS],
	[/^\{@variantrule (?:immunity|resistance|vulnerability)[|}]/i, OTM_KIND_DEFENSE],
];

const OTM_PT_INDEX = "[\\uE100-\\uF8FF]";
const OTM_PT_TYPE = `(?:${Object.keys(OTM_DAMAGE_TYPES).join("|")})\\b`;
const OTM_PT_TYPES = `\\b${OTM_PT_TYPE}(?:(?:,? (?:or|and|and/or) |, )${OTM_PT_TYPE})*`;
// Text within a clause
const OTM_PT_CLAUSE_CHAR = `[^.,;:()${OTM_KIND_HTML}]`;
const OTM_PT_ROLL = `[${OTM_KIND_DAMAGE}${OTM_KIND_DICE}]${OTM_PT_INDEX}`;
const OTM_PT_NUMBER = "(?<![\\w.,+/\\u00D7\\u2013-])[1-9][\\d,]*";
// "7 (2d6)", "(2d6)", "2d6"
const OTM_PT_ROLL_AMOUNT = `(?:(?:${OTM_PT_NUMBER} )?\\(${OTM_PT_ROLL}[^()${OTM_KIND_HTML}]{0,40}\\)|${OTM_PT_ROLL})`;
const OTM_PT_AMOUNT = `(?:${OTM_PT_ROLL_AMOUNT}|${OTM_PT_NUMBER})`;
// "... + Fighter Level", "... plus your Strength modifier"
const OTM_PT_BONUS = `(?: (?:\\+|plus) (?:${OTM_PT_CLAUSE_CHAR}|\\(${OTM_PT_ROLL}\\)){1,60}?)??`;
const OTM_PT_ADJECTIVES = "(?: (?:extra|additional|bonus|more|magical|nonmagical|of|points? of))*";

const OTM_PT_HIT_POINTS = `(?:(?<!temporary )\\bhit points?\\b|${OTM_KIND_HIT_POINTS}${OTM_PT_INDEX})(?! (?:maximum|max|dice|die)\\b)`;
const OTM_PT_HEAL = "\\b(?:regain(?:s|ed|ing)?|restor(?:e|es|ed|ing)|heal(?:s|ed|ing)?|recover(?:s|ed|ing)?)";
// What is between "regain" and the amount or "Hit Points", e.g. "a number of"
const OTM_PT_HEAL_OBJECT = `(?:(?!${OTM_PT_HIT_POINTS}|\\b(?:has|have|had|with|until|if|while|when|than|below)\\b)${OTM_PT_CLAUSE_CHAR}){0,60}?`;

const OTM_PT_ABILITY = "(?:Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma|\\))";

const OTM_RE_HTML = /<\/?[a-z](?:"[^"]*"|'[^']*'|[^'">])*>/gi;
const OTM_RE_TYPE = new RegExp(`\\b${OTM_PT_TYPE}`, "gi");
const OTM_RE_ROLL_AMOUNT = new RegExp(OTM_PT_ROLL_AMOUNT, "gi");
const OTM_RE_ROLL_BRACKET = new RegExp(`\\(${OTM_PT_ROLL}`, "g");

// "Immunity to Poison damage"
const OTM_RE_DEFENSE = new RegExp(`(\\b(?:immunity|immune|resistance|resistant|vulnerability|vulnerable)|${OTM_KIND_DEFENSE}${OTM_PT_INDEX})( (?:to|against) )(${OTM_PT_TYPES})( damage)\\b`, "gi");
// "7 (2d6) Fire damage", "30 Necrotic damage", "1d6 + your Strength modifier Slashing damage"
const OTM_RE_DAMAGE = new RegExp(`(${OTM_PT_AMOUNT}${OTM_PT_BONUS}${OTM_PT_ADJECTIVES} )(${OTM_PT_TYPES})(?= damage\\b)`, "gi");
// One roll whose type is one of several, all joined by "or": "4d6 of either Radiant or Fire damage", "10 (3d6) Fire or Cold damage"
const OTM_PT_TYPE_CHOICE = `\\b${OTM_PT_TYPE}(?:, ${OTM_PT_TYPE})*,? or ${OTM_PT_TYPE}`;
const OTM_RE_DAMAGE_CHOICE = new RegExp(`(${OTM_PT_ROLL_AMOUNT})(?=${OTM_PT_BONUS}${OTM_PT_ADJECTIVES}(?: either)? ${OTM_PT_TYPE_CHOICE} damage\\b)`, "gi");
// "3d8 damage of the chosen type", "22 (5d8) damage of a type chosen by the cultist", when the text also lists the types ("Choose Acid, Cold, or Fire")
const OTM_RE_DAMAGE_CHOSEN = new RegExp(`(${OTM_PT_ROLL_AMOUNT})(?= (?:extra )?damage of (?:(?:the|a|that|your) (?:chosen|same|appropriate)(?: damage)? type|that type|(?:a|the) type (?:you|chosen|determined|of)|your choice|one of)\\b)`, "gi");
const OTM_RE_TYPE_CHOICE = new RegExp(OTM_PT_TYPE_CHOICE, "i");
// "17 (2d8 + 8) Bludgeoning, or 19 (2d10 + 8) Bludgeoning damage if used with two hands". @damage only, as "1d4 Fire Snakes" is not damage
const OTM_RE_DAMAGE_SHORT = new RegExp(`((?:${OTM_PT_NUMBER} \\()?${OTM_KIND_DAMAGE}${OTM_PT_INDEX}\\)? )(${OTM_PT_TYPE})(?! damage\\b|,? (?:or|and|and/or) ${OTM_PT_TYPE}|, ${OTM_PT_TYPE})`, "gi");
// "Psychic damage equal to 3d12"
const OTM_RE_DAMAGE_EQUAL = new RegExp(`(${OTM_PT_TYPES})( damage equal to )(${OTM_PT_ROLL_AMOUNT})`, "gi");
// "the Cold damage increases by 1d8", "increase the Cold damage by 1d8", "the Psychic damage increases to 3d6 at 5th level and 5d6 at 10th level"
// Not "the Fire damage and the Radiant damage increase by 1d6", as that is for both types
const OTM_RE_DAMAGE_INCREASE = new RegExp(`(?<!\\b${OTM_PT_TYPE} damage (?:and|or) (?:the )?)(${OTM_PT_TYPES})( damage(?: (?:(?!\\bdamage\\b)${OTM_PT_CLAUSE_CHAR}){1,50}?)?? (?:increas(?:e|es|ed|ing) (?:by|to)|by) )((?:(?!\\b${OTM_PT_TYPE}|\\bdamage\\b|hit points?|${OTM_PT_ROLL}\\)?${OTM_PT_ADJECTIVES} ${OTM_PT_TYPE})[^.;:${OTM_KIND_HTML}])+)`, "gi");
// Any other "Fire damage"
const OTM_RE_DAMAGE_TYPES = new RegExp(`${OTM_PT_TYPES}(?= damage\\b)`, "gi");
// "regain 1d10 + Fighter Level Hit Points"
const OTM_RE_HEAL = new RegExp(`(${OTM_PT_HEAL} (?:${OTM_PT_HEAL_OBJECT} )??)(${OTM_PT_AMOUNT}${OTM_PT_BONUS}${OTM_PT_ADJECTIVES} )(${OTM_PT_HIT_POINTS})`, "gi");
// "regain a number of Hit Points equal to 2d8". Without an amount, e.g. "regain all Hit Points", it is shown as normal Hit Points
const OTM_RE_HEAL_EQUAL = new RegExp(`(${OTM_PT_HEAL} (?:${OTM_PT_HEAL_OBJECT} )??)(${OTM_PT_HIT_POINTS})( equal to )(${OTM_PT_ROLL_AMOUNT})?`, "gi");
// "spell save DC", "a DC of 15". Not the source abbreviation of Divine Contention, which is in its own HTML element
const OTM_RE_DC = new RegExp(`(?<!${OTM_KIND_HTML}${OTM_PT_INDEX})\\bDCs?\\b|\\bDCs?\\b(?!${OTM_KIND_HTML})`, "g");
// "the healing increases by 2d8"
const OTM_RE_HEALING_INCREASE = /\bhealing(?= increases? by\b)/gi;
// "Ability Check" as a game term: capitalized, not for one ability, and without a DC in the same sentence (which has its own icon)
const OTM_RE_D20 = new RegExp(`(?<!${OTM_PT_ABILITY} )(?<!${OTM_KIND_DC}[^.!?]*)\\b(?:Ability|Skill) Checks?\\b(?![^.!?]*${OTM_KIND_DC})|\\b[dD]20 Tests?\\b|(?<![\\w+])[dD]20s?\\b(?! tests?\\b)`, "g");
const OTM_RE_DEFENSE_TYPE = new RegExp(`(\\b${OTM_PT_TYPE}(?! only\\b))`, "gi");

// Skips text that can't match any of the above
const OTM_RE_IS_RELEVANT = /damage|hit point|d20|healing|(?:Ability|Skill) Check|\bDCs?\b|\{@dc/i;
// #endregion

const otmMarkUpText = str => {
	// Already rendered text is sometimes rendered again
	if (typeof str !== "string" || !OTM_RE_IS_RELEVANT.test(str) || str.includes("data-otm-") || /[\uE000-\uF8FF]/.test(str)) return str;

	const hidden = [];
	const hide = (kind, text) => `${kind}${String.fromCharCode(OTM_INDEX_START + hidden.push(text) - 1)}`;
	const wrap = (attributes, text) => `${hide(OTM_KIND_HTML, `<span ${attributes}>`)}${text}${hide(OTM_KIND_HTML, "</span>")}`;

	const addDcIcon = text => hide(OTM_KIND_DC, `<span ${otmGetIconAttributes("dice", "roll-dice_d20")}>${text}</span>`);
	const color = (type, text) => wrap(`data-otm-dmg="${type.toLowerCase()}"`, text);
	const colorRolls = (type, text) => text.replace(OTM_RE_ROLL_AMOUNT, amount => color(type, amount));
	const addTypeIcon = type => wrap(`data-otm-dmg="${type.toLowerCase()}" ${otmGetIconAttributes("damage", `dmg-type_${OTM_DAMAGE_TYPES[type.toLowerCase()]}`)}`, type);
	const addTypeIcons = types => types.replace(OTM_RE_TYPE, addTypeIcon);
	// Dice are only colored when there is a single type: "Acid or Necrotic damage" has no color of its own
	const getSingleType = types => { const all = types.match(OTM_RE_TYPE); return all.length === 1 ? all[0] : null; };

	// A linked "Hit Points" has its own icon, which is replaced in CSS
	const addHealingIcon = text => text.startsWith(OTM_KIND_HIT_POINTS)
		? wrap(`data-otm-dmg="healing" data-otm-healing-link style="--otm-healing-icon: ${otmGetIconValue("dmg-type_healing")}"`, text)
		: wrap(`data-otm-dmg="healing" ${otmGetIconAttributes("healing", "dmg-type_healing")}`, text);

	const colorChosenRolls = text => OTM_RE_TYPE_CHOICE.test(text) ? text.replace(OTM_RE_DAMAGE_CHOSEN, amount => color("prismatic", amount)) : text;

	const out = colorChosenRolls(Renderer.splitByTags(str)
		.map(part => {
			if (part.startsWith("{@dc ")) return addDcIcon(part);
			if (part.startsWith("{@dcYourSpellSave")) part = Renderer.splitTagByPipe(Renderer.splitFirstSpace(part.slice(1, -1))[1])[0] || "your spell save DC";
			if (/^\{[@=]/.test(part)) return hide(OTM_TAG_KINDS.find(([re]) => re.test(part))?.[1] ?? OTM_KIND_TAG, part);
			return part.replace(OTM_RE_HTML, html => hide(OTM_KIND_HTML, html)).replace(OTM_RE_DC, addDcIcon);
		})
		.join(""))
		.replace(OTM_RE_DAMAGE_CHOICE, amount => color("prismatic", amount))
		.replace(OTM_RE_DEFENSE, (match, word, to, types, damage) => {
			const name = word.startsWith(OTM_KIND_DEFENSE) ? hidden[word.charCodeAt(1) - OTM_INDEX_START] : word;
			const defense = /immun/i.test(name) ? "immunity" : /resist/i.test(name) ? "resistance" : "vulnerability";
			if (!OTM_DEFENSE_ICONS[defense].length) return match;

			const attributes = types.match(OTM_RE_TYPE).map(type => otmGetIconAttributes("defense", ...otmGetDefenseIconNames(defense, type)));
			const attributesLast = attributes.pop();
			const icons = attributes.map(it => wrap(it, "")).join("");
			const type = getSingleType(types);
			// Hidden, so "Poison damage" doesn't get the normal damage type icon as well
			const ptTypes = type ? hide(OTM_KIND_HTML, `<span data-otm-dmg="${type.toLowerCase()}">${types}${damage}</span>`) : `${types.replace(OTM_RE_TYPE, it => color(it, it))}${damage}`;
			return `${icons}${wrap(attributesLast, word)}${to}${ptTypes}`;
		})
		.replace(OTM_RE_DAMAGE, (match, amount, types) => {
			const type = getSingleType(types);
			return type ? color(type, `${amount}${addTypeIcon(type)}`) : match;
		})
		.replace(OTM_RE_DAMAGE_SHORT, (_, amount, type) => color(type, `${amount}${addTypeIcon(type)}`))
		.replace(OTM_RE_DAMAGE_EQUAL, (match, types, between, amount) => {
			const type = getSingleType(types);
			return type ? `${addTypeIcon(type)}${between}${color(type, amount)}` : match;
		})
		.replace(OTM_RE_DAMAGE_INCREASE, (match, types, between, amounts) => {
			const type = getSingleType(types);
			return type ? `${addTypeIcon(type)}${between}${colorRolls(type, amounts)}` : match;
		})
		.replace(OTM_RE_DAMAGE_TYPES, addTypeIcons)
		.replace(OTM_RE_HEAL, (_, heal, amount, hitPoints) => `${heal}${color("healing", `${amount}${addHealingIcon(hitPoints)}`)}`)
		.replace(OTM_RE_HEAL_EQUAL, (_, heal, hitPoints, between, amount) => `${heal}${addHealingIcon(hitPoints)}${between}${amount ? color("healing", amount) : ""}`)
		.replace(OTM_RE_HEALING_INCREASE, addHealingIcon)
		.replace(OTM_RE_D20, text => wrap(otmGetIconAttributes("dice", "roll-dice_d20"), text))
		.replace(OTM_RE_ROLL_BRACKET, text => wrap("data-otm-nowrap", text));

	if (hidden.length > OTM_INDEX_END - OTM_INDEX_START) return str;
	return out.replace(/[\uE000-\uE006]([\uE100-\uF8FF])/g, (_, index) => hidden[index.charCodeAt(0) - OTM_INDEX_START]);
};

const otmAddTextPlugin = renderer => renderer.addPlugin("string_preprocess", (_, {input}) => otmMarkUpText(input));

otmAddTextPlugin(Renderer.get());
// Books and adventures have their own renderer, which loads after this file
document.addEventListener("DOMContentLoaded", () => { if (globalThis.BookUtil) otmAddTextPlugin(BookUtil._renderer); });

// Weapons join their damage and type outside the renderer
otmPatch(Renderer.item, "getRenderedDamageAndProperties", ([ptDamage, ptProperties, ...others], item, {renderer = null} = {}) => {
	const type = item.dmgType && Parser.dmgTypeToFull(item.dmgType);
	const key = OTM_DAMAGE_TYPES[type?.toLowerCase()];
	if (!key || (renderer && renderer !== Renderer.get())) return [ptDamage, ptProperties, ...others];

	const getColored = text => `<span data-otm-dmg="${type.toLowerCase()}">${text}</span>`;
	const addColor = (html, dmg, fnGetNew, suffix = "") => {
		if (!html || !dmg) return html;
		const dice = Renderer.item._renderDamage(dmg);
		return html.replace(`${dice}${suffix}`, () => fnGetNew(dice));
	};

	return [
		addColor(ptDamage, item.dmg1, dice => getColored(`${dice} <span ${otmGetIconAttributes("damage", `dmg-type_${key}`)}>${type}</span>`), ` ${type}`),
		addColor(ptProperties, item.dmg2, getColored),
		...others,
	];
});

// Stat labels are built outside the renderer, so they are tagged as they are added to the page
const OTM_ICON_LABEL_SELECTOR = ".ve-stats :is(b, strong, .ve-stats__sect-header-inner):not([data-otm-icon])";

const otmAddLabelIcon = ele => {
	const name = ele.firstChild?.textContent.trim().replace(/:$/, "");
	const label = OTM_ICON_LABELS[name];
	const key = typeof label === "function" ? label(ele.nextSibling?.textContent.toLowerCase() ?? "") : label;
	const url = key && otmGetIconUrl(key);
	if (!url) return;
	ele.setAttribute("data-otm-icon", OTM_ICON_LABELS_BEFORE_VALUE.has(name) ? "value" : "label");
	ele.style.setProperty("--otm-icon", `url('${url}')`);
};

// Spell links that show the spell's own name are marked, so CSS can style them. Links with custom display text are not
const OTM_SPELL_LINK_SELECTOR = `[data-vet-page="${UrlUtil.PG_SPELLS}"]:not([data-otm-spell-name])`;

const otmMarkSpellName = ele => {
	const nameEncoded = ele.getAttribute("data-vet-hash").split("_")[0];
	if (UrlUtil.encodeForHash(ele.textContent.trim()) === nameEncoded) ele.setAttribute("data-otm-spell-name", "");
};

// "Immunities Fire, Poison" -> each damage type is colored, with an icon if the defense has one
const OTM_DEFENSE_LABEL_SELECTOR = ".ve-stats :is(b, strong)";

const otmAddDefenseIcons = ele => {
	const label = ele.textContent.trim().replace(/:$/, "");
	const defense = Object.keys(OTM_DEFENSE_LABELS).find(key => OTM_DEFENSE_LABELS[key].test(label));
	if (!defense) return;

	const texts = [];
	for (let node = ele.nextSibling; node && !node.matches?.("b, strong"); node = node.nextSibling) if (node.nodeType === Node.TEXT_NODE) texts.push(node);

	texts.forEach(text => text.replaceWith(...text.textContent.split(OTM_RE_DEFENSE_TYPE).map((part, i) => {
		// Every second part is a damage type
		if (i % 2 === 0) return part;
		const eleType = document.createElement("span");
		eleType.setAttribute("data-otm-dmg", part.toLowerCase());
		eleType.textContent = part;
		const icon = otmGetIconValue(...otmGetDefenseIconNames(defense, part));
		if (icon) {
			eleType.setAttribute("data-otm-icon", "defense");
			eleType.style.setProperty("--otm-icon", icon);
		}
		return eleType;
	})));
};

const OTM_ELEMENT_HANDLERS = [
	[OTM_ICON_LABEL_SELECTOR, otmAddLabelIcon],
	[OTM_DEFENSE_LABEL_SELECTOR, otmAddDefenseIcons],
	[OTM_SPELL_LINK_SELECTOR, otmMarkSpellName],
];

new MutationObserver(records => records.forEach(({addedNodes}) => addedNodes.forEach(node => {
	if (node.nodeType !== Node.ELEMENT_NODE) return;
	OTM_ELEMENT_HANDLERS.forEach(([selector, fn]) => {
		if (node.matches(selector)) fn(node);
		node.querySelectorAll(selector).forEach(fn);
	});
}))).observe(document.documentElement, {childList: true, subtree: true});
