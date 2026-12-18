import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const DODUO_SPECIES = {
  id: "doduo",
  pokedexId: "084",
  name: "DODUO",
  types: ["NORMAL", "FLYING"],
  femaleRate: 50,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 96,
  baseStats: {
    hp: 35,
    attack: 85,
    defense: 45,
    specialAtt: 35,
    specialDef: 35,
    speed: 75,
  },
  animations: {
    idle: {
      front: "doduo_front_idle",
      back: "doduo_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 31,
      target: "dodrio",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.peck },
      { level: 20, move: MOVES_DATABASE.growl },
      { level: 24, move: MOVES_DATABASE.furyAttack },
      { level: 30, move: MOVES_DATABASE.drillPeck },
      { level: 40, move: MOVES_DATABASE.triAttack },
      { level: 44, move: MOVES_DATABASE.agility },
    ],

    tmhm: [
      { move: MOVES_DATABASE.whirlwind },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.triAttack },
      { move: MOVES_DATABASE.fly },
    ],
  },
};
