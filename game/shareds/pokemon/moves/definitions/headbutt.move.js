export const HEADBUTT_MOVE = {
  id: "headbutt",
  name: "Coud'Boule",
  type: ["NORMAL"],
  class: ["PHYSICAL"],
  pp: 15,
  power: 70,
  precision: 100,
  desc: "Le lanceur donne un coup de tête. Peut apeurer l'ennemi.",

  effect: {
    type: "VOLATILE",
    volatile: "FRIGHTEN",
    percentage: 30,
    selfTarget: false,
  },
};
