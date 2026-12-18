import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const GASTLY_SPECIES = {
  id: "gastly",
  pokedexId: "092",
  name: "FANTOMINUS",
  types: ["GHOST", "POISON"],
  femaleRate: 50,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 95,
  baseStats: {
    hp: 30,
    attack: 35,
    defense: 30,
    specialAtt: 100,
    specialDef: 35,
    speed: 80,
  },
  animations: {
    idle: {
      front: "gastly_front_idle",
      back: "gastly_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 25,
      target: "haunter",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.hypnosis },
      { level: 1, move: MOVES_DATABASE.lick },
      { level: 16, move: MOVES_DATABASE.nightShade },
      { level: 21, move: MOVES_DATABASE.confuseRay },
      { level: 28, move: MOVES_DATABASE.dreamEater },
      { level: 36, move: MOVES_DATABASE.shadowBall },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.psychic },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.selfDestruct },
      { move: MOVES_DATABASE.dreamEater },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.psywave },
      { move: MOVES_DATABASE.explosion },
    ],
  },
};
