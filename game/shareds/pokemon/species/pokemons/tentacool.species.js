import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const TENTACOOL_SPECIES = {
  id: "tentacool",
  pokedexId: "072",
  name: "TENTACOOL",
  types: ["WATER", "POISON"],
  femaleRate: 50,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 105,
  baseStats: {
    hp: 40,
    attack: 40,
    defense: 35,
    specialAtt: 50,
    specialDef: 100,
    speed: 70,
  },
  animations: {
    idle: {
      front: "tentacool_front_idle",
      back: "tentacool_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 30, target: "tentacruel" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.poisonSting },
      { level: 6, move: MOVES_DATABASE.supersonic },
      { level: 12, move: MOVES_DATABASE.constrict },
      { level: 19, move: MOVES_DATABASE.acid },
      { level: 25, move: MOVES_DATABASE.bubbleBeam },
      { level: 30, move: MOVES_DATABASE.wrap },
      { level: 32, move: MOVES_DATABASE.acidArmor },
      { level: 36, move: MOVES_DATABASE.barrier },
      { level: 43, move: MOVES_DATABASE.screech },
      { level: 49, move: MOVES_DATABASE.hydroPump },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.gigaDrain },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.cut },
      { move: MOVES_DATABASE.surf },
      { move: MOVES_DATABASE.waterfall },
    ],
  },
};
