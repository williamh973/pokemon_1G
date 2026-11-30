export const HORNDRILL_MOVE = {
  id: "hornDrill",
  name: "Empal'Korne",
  type: ["NORMAL"],
  class: ["PHYSICAL"],
  pp: 5,
  power: 1,
  precision: 30,
  desc: "Un coup de corne en vrille qui empale l'ennemi, le mettant K.O. sur le coup s'il est touché.",

  effect: {
    type: "OHKO",
    selfTarget: false,
  },
};
