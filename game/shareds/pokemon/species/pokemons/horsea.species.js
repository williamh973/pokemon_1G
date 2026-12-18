import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const HORSEA_SPECIES = {
  id: "horsea",
  pokedexId: "116",
  name: "HYPOTREMPE",
  types: ["WATER"],
  femaleRate: 50,
  catchRate: 225,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 83,
  baseStats: {
    hp: 30,
    attack: 40,
    defense: 70,
    specialAtt: 70,
    specialDef: 25,
    speed: 60,
  },
  animations: {
    idle: {
      front: "horsea_front_idle",
      back: "horsea_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 32,
      target: "seadra",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.bubble },
      { level: 19, move: MOVES_DATABASE.smokescreen },
      { level: 24, move: MOVES_DATABASE.leer },
      { level: 30, move: MOVES_DATABASE.watergun },
      { level: 37, move: MOVES_DATABASE.agility },
      { level: 45, move: MOVES_DATABASE.hydroPump },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.surf },
    ],
  },
};
