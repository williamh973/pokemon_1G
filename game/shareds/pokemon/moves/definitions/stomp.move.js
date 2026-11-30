export const STOMP_MOVE = {
  id: "stomp",
  name: "Écrasement",
  type: ["NORMAL"],
  class: ["PHYSICAL"],
  pp: 20,
  power: 65,
  precision: 100,
  desc: "Écrase l'ennemi avec un énorme pied. Peut aussi l'apeurer.",

  effect: {
    type: "VOLATILE",
    volatile: "FRIGHTEN",
    percentage: 30,
    selfTarget: false,
  },
};
