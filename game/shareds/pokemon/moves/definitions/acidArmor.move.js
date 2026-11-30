export const ACIDARMOR_MOVE = {
  id: "acidArmor",
  name: "Acidarmure",
  type: ["POISON"],
  class: ["STATUS"],
  pp: 20,
  power: 0,
  precision: null,
  desc: "Le lanceur modifie sa structure moléculaire pour se liquéfier et beaucoup augmenter sa Défense.",

  effect: {
    type: "STAT_STAGE",
    stat: "defense",
    amount: 2,
    percentage: 100,
    selfTarget: true,
  },
};
