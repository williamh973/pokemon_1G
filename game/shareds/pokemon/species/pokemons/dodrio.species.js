import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const DODRIO_SPECIES = {
  id: "dodrio",
  pokedexId: "085",
  name: "DODRIO",
  types: ["NORMAL", "FLYING"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 158,
  baseStats: {
    hp: 60,
    attack: 110,
    defense: 70,
    specialAtt: 60,
    specialDef: 60,
    speed: 100,
  },
  animations: {
    idle: {
      front: "dodrio_front_idle",
      back: "dodrio_back_idle",
    },
  },
  evolutions: [],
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
