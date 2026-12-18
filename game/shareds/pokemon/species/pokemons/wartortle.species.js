import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const WARTORTLE_SPECIES = {
  id: "wartortle",
  pokedexId: "008",
  name: "CARABAFFE",
  types: ["WATER"],
  femaleRate: 12.5,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 143,
  baseStats: {
    hp: 59,
    attack: 63,
    defense: 80,
    specialAtt: 65,
    specialDef: 80,
    speed: 58,
  },
  animations: {
    idle: {
      front: "wartortle_front_idle",
      back: "wartortle_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 36,
      target: "blastoise",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.tailWhip },
      { level: 1, move: MOVES_DATABASE.bubble },
      { level: 8, move: MOVES_DATABASE.bubble },
      { level: 15, move: MOVES_DATABASE.watergun },
      { level: 24, move: MOVES_DATABASE.bite },
      { level: 31, move: MOVES_DATABASE.withdraw },
      { level: 39, move: MOVES_DATABASE.skullBash },
      { level: 47, move: MOVES_DATABASE.hydroPump },
      { level: 60, move: MOVES_DATABASE.irondefense },
    ],

    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.megaKick },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.counter },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.surf },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
