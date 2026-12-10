export const PETALDANCE_MOVE = {
  id: "petalDance",
  name: "Danse Fleurs",
  type: ["GRASS"],
  class: ["SPECIAL"],
  pp: 10,
  power: 70,
  precision: 100,
  desc: "Le lanceur attaque en projetant des pétales pendant deux à trois tours avant de céder à la confusion.",

  effect: {
    type: "VOLATILE",
    volatile: "RAMPAGE",
    percentage: 100,
    minCount: 2,
    maxCount: 3,
    selfTarget: false,
  },
};
