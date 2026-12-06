export const SUPERFANG_MOVE = {
  id: "superFang",
  name: "Croc Fatal",
  type: ["NORMAL"],
  class: ["PHYSICAL"],
  pp: 10,
  power: 0,
  precision: 90,
  desc: "Une vilaine morsure d'incisives qui réduit de moitié les PV de l'ennemi.",

  effect: {
    type: "VARIABLE_DAMAGE",
    specificity: "LEVEL",
    selfTarget: false,
  },
};
