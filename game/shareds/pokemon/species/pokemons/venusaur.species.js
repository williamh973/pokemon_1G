import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const VENUSAUR_SPECIES = {
  id: "venusaur",
  pokedexId: "003",
  name: "FLORIZARRE",

  types: ["GRASS", "POISON"],

  femaleRate: 50,
  catchRate: 45,

  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,

  baseExp: 208,

  baseStats: {
    hp: 80,
    attack: 82,
    defense: 83,
    specialAtt: 100,
    specialDef: 100,
    speed: 80,
  },

  animations: {
    idle: {
      front: "venusaur_front_idle",
      back: "venusaur_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 1, move: MOVES_DATABASE.vineWhip },
      { level: 7, move: MOVES_DATABASE.leechSeed },
      { level: 13, move: MOVES_DATABASE.vineWhip },
      { level: 22, move: MOVES_DATABASE.poisonPowder },
      { level: 28, move: MOVES_DATABASE.razorLeaf },
      { level: 34, move: MOVES_DATABASE.petalDance },
      { level: 43, move: MOVES_DATABASE.growth },
      { level: 55, move: MOVES_DATABASE.sleepPowder },
      { level: 65, move: MOVES_DATABASE.solarBeam },
    ],

    tmhm: [
      { move: MOVES_DATABASE.swordsDance },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.solarBeam },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.cut },
    ],
  },
};
