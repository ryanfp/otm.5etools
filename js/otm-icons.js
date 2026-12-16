"use strict";

/*
========================
        OTM ICONS
========================
*/

// Deployed: icons pushed to GitHub. Local: this copy's own icons, so new ones show up before they are pushed
const OTM_ICON_ROOT = globalThis.IS_DEPLOYED
	? "https://raw.githubusercontent.com/ryanfp/overthemoondnd.5etools/main/img/assets/icons/"
	: new URL("../img/assets/icons/", document.currentScript.src).href;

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
	obj[fnName] = function (...args) { return fnAddIcon(fnOriginal.apply(this, args), ...args); };
};

otmPatch(Renderer.hover, "getHoverElementAttributes", (attributes, {page, hash}) => `${attributes} ${otmGetTagIconAttributes(page, hash.split("_")[0], "data-otm-icon")}`);
otmPatch(Renderer.utils, "getNameTr", (html, ent, opts) => html.replace("<th ", `<th ${otmGetTagIconAttributes(opts?.page, ent.name?.toUrlified() ?? "", "data-otm-icon-title")} `));

// Hover-only entries (no page of their own) build their title without a page, so their title icon is added here
// Faux page (as used by the hover link) -> its renderer
const OTM_ICON_HOVER_ONLY_RENDERERS = {
	"skill": Renderer.skill,
};

Object.entries(OTM_ICON_HOVER_ONLY_RENDERERS).forEach(([page, renderClass]) => otmPatch(renderClass, "getCompactRenderedString", (html, ent) => html.replace("<th ", `<th ${otmGetTagIconAttributes(page, ent.name?.toUrlified() ?? "", "data-otm-icon-title")} `)));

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

const OTM_ELEMENT_HANDLERS = [
	[OTM_ICON_LABEL_SELECTOR, otmAddLabelIcon],
	[OTM_SPELL_LINK_SELECTOR, otmMarkSpellName],
];

new MutationObserver(records => records.forEach(({addedNodes}) => addedNodes.forEach(node => {
	if (node.nodeType !== Node.ELEMENT_NODE) return;
	OTM_ELEMENT_HANDLERS.forEach(([selector, fn]) => {
		if (node.matches(selector)) fn(node);
		node.querySelectorAll(selector).forEach(fn);
	});
}))).observe(document.documentElement, {childList: true, subtree: true});
