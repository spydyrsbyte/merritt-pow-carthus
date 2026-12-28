export const UR_PRIEST_SCALE = "urPriest";

const ORISONS = [4, 5, 5, 6, 6, 6, 6, 6, 6, 6];

const SPELLS = [
  [2],
  [3, 0],
  [3, 1, 0],
  [3, 2, 1, 0],
  [3, 3, 2, 1, 0],
  [3, 3, 3, 2, 1, 0],
  [4, 3, 3, 3, 2, 1, 0],
  [4, 4, 3, 3, 3, 2, 1, 0],
  [5, 4, 4, 4, 4, 3, 2, 1, 0],
  [5, 5, 4, 4, 4, 4, 3, 2, 1]
];

export const UR_PRIEST_CASTS = Object.freeze(SPELLS.map((spells) => [Infinity, ...spells]));

export const UR_PRIEST_PREPARED = Object.freeze(SPELLS.map((spells, index) => [ORISONS[index], ...spells]));
