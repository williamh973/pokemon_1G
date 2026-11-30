export const ROCKSLIDE_MOVE = {
  id: "rockSlide",
  name: "Éboulement",
  type: ["ROCK"],
  class: ["PHYSICAL"],
  pp: 10,
  power: 75,
  precision: 90,
  desc: "Envoie de gros rochers sur la cible pour lui infliger des dégâts. Peut aussi l'apeurer.",

  effect: {
    type: "VOLATILE",
    volatile: "FRIGHTEN",
    percentage: 20,
    selfTarget: false,
  },
};
