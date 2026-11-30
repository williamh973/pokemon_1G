export const DRAGONRAGE_MOVE = {
  id: "dragonRage",
  name: "Draco-Rage",
  type: ["DRAGON"],
  class: ["SPECIAL"],
  pp: 10,
  power: 1,
  precision: 100,
  desc: "Inflige toujours 40 PV de dégâts",

  effect: {
    type: "STATIC_DAMAGE",
    amount: 40,
    selfTarget: false,
  },
};
