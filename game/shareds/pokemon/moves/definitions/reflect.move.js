export const REFLECT_MOVE = {
  id: "reflect",
  name: "Protection",
  type: ["PSYCHIC"],
  class: ["STATUS"],
  pp: 20,
  power: 0,
  precision: null,
  desc: "Crée un fabuleux mur de lumière qui réduit les dégâts causés par les capacités physiques pendant cinq tours.",

  effect: {
    type: "TEAM_PROTECT",
    stat: "defense",
    count: 5,
  },
};
