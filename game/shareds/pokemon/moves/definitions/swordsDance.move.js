export const SWORDSDANCE_MOVE = {
  id: "swordsDance",
  name: "Danse Lames",
  type: ["NORMAL"],
  class: ["STATUT"],
  pp: 20,
  power: 0,
  precision: null,
  desc: "Une danse frénétique qui exalte l'esprit combatif. Augmente beaucoup l'Attaque du lanceur.",

  effect: {
    type: "STAT_STAGE",
    stat: "attack",
    amount: 2,
    percentage: 100,
    selfTarget: true,
  },
};
