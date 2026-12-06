export const LOWKIK_MOVE = {
  id: "lowKik",
  name: "Balayage",
  type: ["FIGHT"],
  class: ["PHYSICAL"],
  pp: 20,
  power: 50,
  precision: 90,
  desc: "Un puissant coup de pied bas qui fauche l'ennemi. Il est plus efficace contre les ennemis lourds.",

  effect: {
    type: "VARIABLE_DAMAGE",
    specificity: "WEIGHT",
    selfTarget: false,
  },
};
