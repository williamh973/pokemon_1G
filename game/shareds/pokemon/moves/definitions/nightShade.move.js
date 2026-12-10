export const NIGHTSHADE_MOVE = {
  id: "nightShade",
  name: "Ténèbres",
  type: ["GHOST"],
  class: ["SPECIAL"],
  pp: 15,
  power: 1,
  precision: 100,
  desc: "Le lanceur invoque un mirage. Inflige des dégâts équivalents au niveau du lanceur.",

  effect: {
    type: "STATIC_DAMAGE",
    specificity: "LEVEL",
    selfTarget: false,
  },
};
