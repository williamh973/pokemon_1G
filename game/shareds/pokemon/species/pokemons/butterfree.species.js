import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const BUTTERFREE_SPECIES = {
  id: "butterfree",
  pokedexId: "012",
  name: "PAPILUSION",

  types: ["BUG", "FLYING"],

  femaleRate: 50,
  catchRate: 45,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,

  baseExp: 178,

  baseStats: {
    hp: 60,
    attack: 45,
    defense: 50,
    specialAtt: 90,
    specialDef: 80,
    speed: 70,
  },

  animations: {
    idle: {
      front: "butterfree_front_idle",
      back: "butterfree_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.confusion },
      { level: 10, move: MOVES_DATABASE.gust },
      { level: 12, move: MOVES_DATABASE.confusion },
      { level: 15, move: MOVES_DATABASE.poisonPowder },
      { level: 16, move: MOVES_DATABASE.stunSpore },
      { level: 17, move: MOVES_DATABASE.sleepPowder },
      { level: 21, move: MOVES_DATABASE.supersonic },
      { level: 26, move: MOVES_DATABASE.whirlwind },
      { level: 32, move: MOVES_DATABASE.psybeam },
    ],

    tmhm: [
      { move: MOVES_DATABASE.razorWind },
      { move: MOVES_DATABASE.whirlwind },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.solarBeam },
      { move: MOVES_DATABASE.psychic },
      { move: MOVES_DATABASE.teleport },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.psywave },
    ],
  },
};
