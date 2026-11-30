export const WRAP_MOVE = {
  id: "wrap",
  name: "Ligotage",
  type: ["NORMAL"],
  class: ["PHYSICAL"],
  pp: 20,
  power: 15,
  precision: 90,
  desc: "Le lanceur ligote l'ennemi avec des lianes ou son corps pour l'écraser durant quatre à cinq tours.",

  effect: {
    type: "MULTI_HIT",
    minCount: 2,
    maxCount: 5,
    selfTarget: false,
  },
};
