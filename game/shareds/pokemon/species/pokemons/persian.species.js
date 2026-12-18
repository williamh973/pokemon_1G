import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const PERSIAN_SPECIES = {
  id: "persian",
  pokedexId: "053",
  name: "PERSIAN",
  types: ["NORMAL"],
  femaleRate: 50,
  catchRate: 90,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 148,
  baseStats: {
    hp: 65,
    attack: 70,
    defense: 60,
    specialAtt: 65,
    specialDef: 65,
    speed: 115,
  },
  animations: {
    idle: {
      front: "persian_front_idle",
      back: "persian_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 1, move: MOVES_DATABASE.bite },
      { level: 1, move: MOVES_DATABASE.screech },
      { level: 12, move: MOVES_DATABASE.bite },
      { level: 17, move: MOVES_DATABASE.payday },
      { level: 24, move: MOVES_DATABASE.screech },
      { level: 37, move: MOVES_DATABASE.furySwipes },
      { level: 51, move: MOVES_DATABASE.slash },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.payday },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
    ],
  },
};
