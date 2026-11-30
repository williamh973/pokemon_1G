export const DEFENSECURL_MOVE = {
  id: "defensecurl",
  name: "Boul'Armure",
  type: ["NORMAL"],
  class: ["STATUT"],
  pp: 40,
  power: 0,
  precision: null,
  desc: "Le lanceur s'enroule pour cacher ses points faibles, ce qui augmente sa Défense.",
  selfTarget: true,

  effect: {
    type: "STAT_STAGE",
    stat: "defense",
    amount: 1,
    percentage: 100,
    selfTarget: true,
  },
};
