import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const CLOYSTER_SPECIES = {
  id: "cloyster",
  pokedexId: "091",
  name: "CRUSTABRI",
  types: ["WATER", "ICE"],
  femaleRate: 50,
  catchRate: 60,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 203,
  baseStats: {
    hp: 50,
    attack: 95,
    defense: 180,
    specialAtt: 85,
    specialDef: 45,
    speed: 70,
  },
  animations: {
    idle: {
      front: "cloyster_front_idle",
      back: "cloyster_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.withdraw },
      { level: 1, move: MOVES_DATABASE.confusion },
      { level: 1, move: MOVES_DATABASE.barrier },
      { level: 15, move: MOVES_DATABASE.supersonic },
      { level: 22, move: MOVES_DATABASE.auroraBeam },
      { level: 30, move: MOVES_DATABASE.spikeCannon },
      { level: 36, move: MOVES_DATABASE.leer },
      { level: 43, move: MOVES_DATABASE.clamp },
      { level: 50, move: MOVES_DATABASE.iceBeam },
      { level: 57, move: MOVES_DATABASE.irondefense },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.teleport },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.selfDestruct },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.explosion },
      { move: MOVES_DATABASE.auroraBeam },
      { move: MOVES_DATABASE.surf },
      { move: MOVES_DATABASE.hyperBeam },
    ],
  },
};
