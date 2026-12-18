import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const TENTACRUEL_SPECIES = {
  id: "tentacruel",
  pokedexId: "073",
  name: "TENTACRUEL",
  types: ["WATER", "POISON"],
  femaleRate: 50,
  catchRate: 60,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 205,
  baseStats: {
    hp: 80,
    attack: 70,
    defense: 65,
    specialAtt: 80,
    specialDef: 120,
    speed: 100,
  },
  animations: {
    idle: {
      front: "tentacruel_front_idle",
      back: "tentacruel_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.poisonSting },
      { level: 1, move: MOVES_DATABASE.supersonic },
      { level: 1, move: MOVES_DATABASE.constrict },
      { level: 6, move: MOVES_DATABASE.supersonic },
      { level: 12, move: MOVES_DATABASE.constrict },
      { level: 19, move: MOVES_DATABASE.acid },
      { level: 25, move: MOVES_DATABASE.bubbleBeam },
      { level: 30, move: MOVES_DATABASE.wrap },
      { level: 34, move: MOVES_DATABASE.acidArmor },
      { level: 38, move: MOVES_DATABASE.barrier },
      { level: 47, move: MOVES_DATABASE.screech },
      { level: 55, move: MOVES_DATABASE.hydroPump },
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
