export const HAZE_MOVE = {
  id: "haze",
  name: "Buée Noire",
  type: ["ICE"],
  class: ["STATUT"],
  pp: 30,
  power: 0,
  precision: null,
  desc: "Crée un brouillard qui annule les changements de stats de tous les Pokémon au combat.",

  effect: {
    type: "NEGATES_STAT_STAGE_CHANGE",
  },
};
