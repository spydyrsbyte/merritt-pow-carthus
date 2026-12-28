import { UR_PRIEST_CASTS, UR_PRIEST_PREPARED, UR_PRIEST_SCALE } from "./data.mjs";

export function registerUrPriestCasting() {
  const { castsPerDay, spellsPreparedPerDay } = pf1.config.casterProgression;
  pf1.config.spellcasting.scale[UR_PRIEST_SCALE] = { label: "MERRITT_POW_CARTHUS.Casting.UrPriest" };
  castsPerDay.prepared = { [UR_PRIEST_SCALE]: UR_PRIEST_CASTS, ...castsPerDay.prepared };
  spellsPreparedPerDay.prepared = { [UR_PRIEST_SCALE]: UR_PRIEST_PREPARED, ...spellsPreparedPerDay.prepared };
}
