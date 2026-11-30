export const SLASH_MOVE = {
  id: "slash",
  name: "Tranche",
  type: ["NORMAL"],
  class: ["PHYSICAL"],
  pp: 20,
  power: 70,
  precision: 100,
  desc: "Un coup de griffe ou autre tranche l'ennemi. Taux de critiques élevé.",

  effect: {
    type: "HIGH_CC_RATE",
    selfTarget: true,
  },
};
