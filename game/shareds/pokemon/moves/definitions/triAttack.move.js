export const TRIATTACK_MOVE = {
  id: "triAttack",
  name: "Triplattaque",
  type: ["NORMAL"],
  class: ["SPECIAL"],
  pp: 10,
  power: 80,
  precision: 100,
  desc: "Le lanceur envoie trois boules d'énergie simultanément. Peut aussi paralyser, brûler ou geler l'ennemi.",

  effects: [
    {
      type: "STATUS",
      status: "PARALYSIS",
      percentage: 20,
      selfTarget: false,
    },
    {
      type: "STATUS",
      status: "BURN",
      percentage: 20,
      selfTarget: false,
    },
    {
      type: "STATUS",
      status: "FREEZE",
      percentage: 20,
      selfTarget: false,
    },
  ],
};
