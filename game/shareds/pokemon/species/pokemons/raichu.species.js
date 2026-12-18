import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const RAICHU_SPECIES = {
  id: "raichu",

  pokedexId: "026",

  name: "RAICHU",

  types: ["ELECTRIC"],

  femaleRate: 50,

  catchRate: 75,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 122,

  baseStats: {
    hp: 60,
    attack: 90,
    defense: 55,
    specialAtt: 90,
    specialDef: 80,
    speed: 100,
  },

  animations: {
    idle: {
      front: "raichu_front_idle",
      back: "raichu_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.thundershock },
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 1, move: MOVES_DATABASE.thunderWave },
      { level: 1, move: MOVES_DATABASE.thunderBolt },
    ],

    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.megaKick },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.payday },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.thunderWave },
      { move: MOVES_DATABASE.flash },
    ],
  },
};
