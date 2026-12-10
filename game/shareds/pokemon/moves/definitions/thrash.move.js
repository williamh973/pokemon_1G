export const THRASH_MOVE = {
  id: "thrash",
  name: "Mania",
  type: ["NORMAL"],
  class: ["PHYSICAL"],
  pp: 10,
  power: 90,
  precision: 100,
  desc: "Une attaque furieuse qui dure de deux à trois tours. Le lanceur devient confus.",

  effect: {
    type: "VOLATILE",
    volatile: "RAMPAGE",
    percentage: 100,
    minCount: 4,
    maxCount: 5,
    selfTarget: false,
  },
};
