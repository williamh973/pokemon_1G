export const LEECHSEED_MOVE = {
  id: "leechSeed",
  name: "Vampigraine",
  type: ["GRASS"],
  class: ["STATUS"],
  pp: 10,
  power: 0,
  precision: 90,
  desc: "Une graine est semée sur l'ennemi. À chaque tour, elle lui dérobe des PV que le lanceur récupère.",

  effect: {
    type: "VOLATILE",
    volatile: "LEECH",
    percentage: 100,
    selfTarget: false,

    condition: {
      isRepeatable: false,
      selfTarget: false,
    },
  },
};
