export const HARDEN_MOVE = {
  id: "harden",
  name: "Armure",
  type: ["NORMAL"],
  class: ["STATUT"],
  pp: 30,
  power: 0,
  precision: null,
  desc: "Augmente la Défense du lanceur d'un niveau.",

  effect: {
    type: "STAT_STAGE",
    stat: "defense",
    amount: 1,
    percentage: 100,
    selfTarget: true,
  },
};
