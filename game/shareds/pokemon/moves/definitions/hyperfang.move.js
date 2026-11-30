export const HYPERFANG_MOVE = {
  id: "hyperFang",
  name: "Croc de Mort",
  type: ["NORMAL"],
  class: ["PHYSICAL"],
  pp: 15,
  power: 80,
  precision: 90,
  desc: "Le lanceur mord l'ennemi à l'aide de ses incisives aiguisées. Peut aussi l'apeurer.",

  effect: {
    type: "VOLATILE",
    volatile: "FRIGHTEN",
    percentage: 10,
    selfTarget: false,
  },
};
