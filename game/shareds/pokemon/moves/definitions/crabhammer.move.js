export const CRABHAMMER_MOVE = {
  id: "crabhammer",
  name: "Pince-Masse",
  type: ["WATER"],
  class: ["PHYSICAL"],
  pp: 10,
  power: 90,
  precision: 85,
  desc: "Une grande pince martèle l'ennemi. Taux de critiques élevé.",

  effect: {
    type: "HIGH_CC_RATE",
    selfTarget: false,
  },
};
