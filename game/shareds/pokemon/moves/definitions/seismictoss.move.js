export const SEISMICTOSS_MOVE = {
  id: "seismictoss",
  name: "Frappe Atlas",
  type: ["FIGHT"],
  class: ["PHYSICAL"],
  pp: 20,
  power: 1,
  precision: 100,
  desc: "La cible est projetée grâce au pouvoir de la gravité. Cette capacité inflige des dégâts égaux au niveau du lanceur.",

  effect: {
    type: "VARIABLE_DAMAGE",
    specificity: "LEVEL",
    selfTarget: false,
  },
};
