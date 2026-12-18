import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const VILEPLUME_SPECIES = {
  id: "vileplume",
  pokedexId: "045",
  name: "RAFFLESIA",
  types: ["GRASS", "POISON"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 184,
  baseStats: {
    hp: 75,
    attack: 80,
    defense: 85,
    specialAtt: 100,
    specialDef: 90,
    speed: 50,
  },
  animations: {
    idle: {
      front: "vileplume_front_idle",
      back: "vileplume_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.stunSpore },
      { level: 1, move: MOVES_DATABASE.sleepPowder },
      { level: 1, move: MOVES_DATABASE.acid },
      { level: 1, move: MOVES_DATABASE.petalDance },
      { level: 15, move: MOVES_DATABASE.poisonPowder },
      { level: 17, move: MOVES_DATABASE.stunSpore },
      { level: 19, move: MOVES_DATABASE.sleepPowder },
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
