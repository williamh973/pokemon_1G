export const DISABLE_MOVE = {
  id: "disable",
  name: "Entrave",
  type: ["NORMAL"],
  class: ["STATUT"],
  pp: 20,
  power: 0,
  precision: 100,
  desc: "Empêche l'ennemi d'employer à nouveau sa dernière attaque. Dure quatre tours.",

  effect: {
    type: "VOLATILE",
    volatile: "DISABLED_LAST_MOVE",
    percentage: 55,
    selfTarget: false,
  },
};
