export const COMETPUNCH_MOVE = {
  id: "cometPunch",
  name: "Poing Comète",
  type: ["NORMAL"],
  class: ["PHYSICAL"],
  pp: 15,
  power: 18,
  precision: 85,
  desc: "Le lanceur envoie une rafale de coups de poing qui frappe la cible cinq fois d'affilée.",

  effect: {
    type: "MULTI_HIT",
    minCount: 2,
    maxCount: 5,
    selfTarget: false,
  },
};
