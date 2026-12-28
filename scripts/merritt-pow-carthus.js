import { registerUrPriestCasting } from "./Casting/main.mjs";
import { replaceLanguages } from "./Languages/main.mjs";

export const MODULE_ID = "merritt-pow-carthus";
export const RUSH_KIND = "rush";

Hooks.once("merritt-pow.registerManeuverKinds", ({ register }) => register({ id: RUSH_KIND, label: "MERRITT_POW_CARTHUS.Maneuver.Kinds.rush" }));
Hooks.once("init", replaceLanguages);
Hooks.once("init", registerUrPriestCasting);
