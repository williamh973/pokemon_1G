export const METRONOME_MOVE = {
  id: "metronome",
  name: "Métronome",
  type: ["NORMAL"],
  class: ["STATUT"],
  pp: 10,
  power: 0,
  precision: null,
  desc: "Le lanceur agite un doigt et stimule son cerveau pour utiliser presque n'importe quelle capacité au hasard.",

  effect: {
    type: "RANDOM_MOVE",
    selfTarget: false,
  },
};
