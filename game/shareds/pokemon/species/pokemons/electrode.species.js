import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const ELECTRODE_SPECIES = {
  id: "electrode",
  pokedexId: "101",
  name: "ELECTRODE",
  types: ["ELECTRIC"],
  femaleRate: 0,
  catchRate: 60,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 150,
  baseStats: {
    hp: 60,
    attack: 50,
    defense: 70,
    specialAtt: 80,
    specialDef: 80,
    speed: 140,
  },
  animations: {
    idle: {
      front: "electrode_front_idle",
      back: "electrode_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 8, move: MOVES_DATABASE.screech },
      { level: 15, move: MOVES_DATABASE.sonicBoom },
      { level: 27, move: MOVES_DATABASE.selfDestruct },
      { level: 37, move: MOVES_DATABASE.lightScreen },
      { level: 42, move: MOVES_DATABASE.swift },
      { level: 46, move: MOVES_DATABASE.explosion },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.teleport },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.selfDestruct },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.thunderWave },
      { move: MOVES_DATABASE.explosion },
      { move: MOVES_DATABASE.flash },
    ],
  },
};
