export const WATERFALL_MOVE = {
  id: "waterfall",
  name: "Cascade",
  type: ["WATER"],
  class: ["PHYSICAL"],
  pp: 15,
  power: 80,
  precision: 100,
  desc: "Le lanceur charge l'ennemi à une vitesse remarquable, ce qui peut l'apeurer.",

  effect: {
    type: "VOLATILE",
    volatile: "FRIGHTEN",
    percentage: 20,
    selfTarget: false,
  },
};
