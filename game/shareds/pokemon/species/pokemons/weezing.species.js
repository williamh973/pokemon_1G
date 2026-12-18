import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const WEEZING_SPECIES = {
  id: "weezing",
  pokedexId: "110",
  name: "SMOGOGO",
  types: ["POISON"],
  femaleRate: 50,
  catchRate: 60,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 173,
  baseStats: {
    hp: 65,
    attack: 90,
    defense: 120,
    specialAtt: 85,
    specialDef: 70,
    speed: 60,
  },
  animations: {
    idle: {
      front: "weezing_front_idle",
      back: "weezing_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.smog },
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
