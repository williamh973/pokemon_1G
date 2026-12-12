export const LIGHTSCREEN_MOVE = {
  id: "lightScreen",
  name: "Mur Lumière",
  type: ["PSYCHIC"],
  class: ["STATUS"],
  pp: 30,
  power: 0,
  precision: null,
  desc: "Crée un fabuleux mur de lumière qui réduit les dégâts causés par les capacités spéciales pendant cinq tours.",

  effect: {
    type: "TEAM_PROTECT",
    stat: "specialDef",
    count: 6,
  },
};
