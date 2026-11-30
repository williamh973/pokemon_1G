export const SUBMISSION_MOVE = {
  id: "submission",
  name: "Sacrifice",
  type: ["FIGHT"],
  class: ["PHYSICAL"],
  pp: 25,
  power: 80,
  precision: 80,
  desc: "Le lanceur agrippe l'ennemi et l'écrase au sol. Blesse aussi légèrement le lanceur.",

  consequence: {
    type: "BACKWARD",
    rate: 20,
    selfTarget: true,
  },
};
