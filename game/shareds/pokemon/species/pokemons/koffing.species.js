import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const KOFFING_SPECIES = {
  id: "koffing",
  pokedexId: "109",
  name: "SMOGO",
  types: ["POISON"],
  femaleRate: 50,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 114,
  baseStats: {
    hp: 40,
    attack: 65,
    defense: 95,
    specialAtt: 60,
    specialDef: 45,
    speed: 35,
  },
  animations: {
    idle: {
      front: "koffing_front_idle",
      back: "koffing_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 35,
      target: "weezing",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.smog },
      { level: 24, move: MOVES_DATABASE.poisonGas },
      { level: 32, move: MOVES_DATABASE.sludge },
      { level: 37, move: MOVES_DATABASE.smokescreen },
      { level: 40, move: MOVES_DATABASE.selfDestruct },
      { level: 45, move: MOVES_DATABASE.haze },
      { level: 48, move: MOVES_DATABASE.explosion },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.selfDestruct },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.explosion },
    ],
  },
};
