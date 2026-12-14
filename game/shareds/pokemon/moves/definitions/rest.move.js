export const REST_MOVE = {
  id: "rest",
  name: "Repos",
  type: ["PSYCHIC"],
  class: ["STATUT"],
  pp: 5,
  power: 0,
  precision: null,
  desc: "Le lanceur regagne tous ses PV et soigne ses altérations de statut, puis il dort pendant deux tours.",

  effect: {
    type: "DRAIN",
    stat: "hp",
    amount: 100,
    percentage: 100,
    selfTarget: true,

    consequence: {
      type: "STATUS",
      status: "SLEEP",
      percentage: 100,
      minCount: 3,
      maxCount: 3,
      selfTarget: true,
    },
  },
};
