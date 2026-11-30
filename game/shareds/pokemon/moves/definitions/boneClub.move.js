export const BONECLUB_MOVE = {
  id: "boneClub",
  name: "Massd'Os",
  type: ["GROUND"],
  class: ["PHYSICAL"],
  pp: 20,
  power: 65,
  precision: 85,
  desc: "Massd'Os inflige des dégâts et a 10% de chances d'apeurer la cible.",

  effect: {
    type: "VOLATILE",
    volatile: "FRIGHTEN",
    percentage: 10,
    selfTarget: false,
  },
};
