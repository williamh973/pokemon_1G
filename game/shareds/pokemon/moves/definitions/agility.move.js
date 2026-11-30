export const AGILITY_MOVE = {
  id: "agility",
  name: "Hâte",
  type: ["PSYCHIC"],
  class: ["STATUS"],
  pp: 30,
  power: 0,
  precision: null,
  desc: "Le lanceur se relaxe et allège son corps pour beaucoup augmenter sa Vitesse.",

  effect: {
    type: "STAT_STAGE",
    stat: "speed",
    amount: 2,
    percentage: 100,
    selfTarget: true,
  },
};
