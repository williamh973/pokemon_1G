export const DOUBLEKICK_MOVE = {
  id: "doublekick",
  name: "Double Pied",
  type: ["FIGHT"],
  class: ["PHYSICAL"],
  pp: 30,
  power: 30,
  precision: 100,
  desc: "Deux coups de pied qui frappent l'ennemi deux fois d'affilée.",

  effect: {
    type: "MULTI_HIT",
    minCount: 2,
    maxCount: 2,
    selfTarget: false,
  },
};
