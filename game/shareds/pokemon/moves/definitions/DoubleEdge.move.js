export const DOUBLEEDGE_MOVE = {
  id: "doubleEdge",
  name: "Damoclès",
  type: ["NORMAL"],
  class: ["PHYSICAL"],
  pp: 15,
  power: 100,
  precision: 100,
  desc: "Une charge dangereuse et imprudente. Blesse aussi gravement le lanceur.",

  consequence: {
    type: "BACKWARD",
    rate: 25,
    selfTarget: true,
  },
};
