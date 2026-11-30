export const GROWTH_MOVE = {
  id: "growth",
  name: "Croissance",
  type: ["GRASS"],
  class: ["STATUT"],
  pp: 20,
  power: 0,
  precision: null,
  desc: "Le corps du lanceur se développe. Augmente l'Attaque et l'Attaque Spéciale.",

  effect: {
    type: "STAT_STAGE",
    stats: ["attack", "specialAtt"],
    amount: 1,
    percentage: 100,
    selfTarget: true,
  },
};
