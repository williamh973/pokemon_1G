export const TAKEDOWN_MOVE = {
  id: "takeDown",
  name: "Bélier",
  type: ["NORMAL"],
  class: ["PHYSICAL"],
  pp: 20,
  power: 90,
  precision: 85,
  desc: "Une charge violente qui blesse aussi légèrement le lanceur.",

  consequence: {
    type: "BACKWARD",
    rate: 22.5,
    selfTarget: true,
  },
};
