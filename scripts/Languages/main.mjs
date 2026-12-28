import { LANGUAGE_KEYS } from "./data.mjs";

const LABEL_PREFIX = "MERRITT_POW_CARTHUS.Language";

export function replaceLanguages() {
  pf1.config.languages = Object.fromEntries(LANGUAGE_KEYS.map((key) => [key, `${LABEL_PREFIX}.${key}`]));
}
