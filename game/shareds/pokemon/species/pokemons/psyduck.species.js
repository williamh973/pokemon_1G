import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const PSYDUCK_SPECIES = {
  id: "psyduck",
  pokedexId: "054",
  name: "PSYKOKWAK",
  types: ["WATER"],
  femaleRate: 50,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 80,
  baseStats: {
    hp: 50,
    attack: 52,
    defense: 48,
    specialAtt: 65,
    specialDef: 50,
    speed: 55,
  },
  animations: {
    idle: {
      front: "psyduck_front_idle",
      back: "psyduck_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 33, target: "golduck" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 28, move: MOVES_DATABASE.tailWhip },
      { level: 31, move: MOVES_DATABASE.disable },
      { level: 36, move: MOVES_DATABASE.confusion },
      { level: 43, move: MOVES_DATABASE.furySwipes },
      { level: 52, move: MOVES_DATABASE.hydroPump },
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
      { move: MOVES_DATABASE.payday },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.counter },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.surf },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
