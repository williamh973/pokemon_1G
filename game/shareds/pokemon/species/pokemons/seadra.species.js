import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const SEADRA_SPECIES = {
  id: "seadra",
  pokedexId: "117",
  name: "HYPOCÉAN",
  types: ["WATER"],
  femaleRate: 50,
  catchRate: 75,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 155,
  baseStats: {
    hp: 55,
    attack: 65,
    defense: 95,
    specialAtt: 95,
    specialDef: 45,
    speed: 85,
  },
  animations: {
    idle: {
      front: "seadra_front_idle",
      back: "seadra_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.bubble },
      { level: 1, move: MOVES_DATABASE.smokescreen },
      { level: 19, move: MOVES_DATABASE.smokescreen },
      { level: 24, move: MOVES_DATABASE.leer },
      { level: 30, move: MOVES_DATABASE.watergun },
      { level: 41, move: MOVES_DATABASE.agility },
      { level: 52, move: MOVES_DATABASE.hydroPump },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.surf },
    ],
  },
};
