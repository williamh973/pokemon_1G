import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const RATTATA_SPECIES = {
  id: "rattata",
  pokedexId: "019",
  name: "RATTATA",
  types: ["NORMAL"],
  femaleRate: 50,
  catchRate: 255,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 57,
  baseStats: {
    hp: 30,
    attack: 56,
    defense: 35,
    specialAtt: 25,
    specialDef: 35,
    speed: 72,
  },
  animations: {
    idle: {
      front: "rattata_front_idle",
      back: "rattata_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 27, target: "raticate" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.tailWhip },
      { level: 7, move: MOVES_DATABASE.quickAttack },
      { level: 14, move: MOVES_DATABASE.hyperFang },
      { level: 23, move: MOVES_DATABASE.focusEnergy },
      { level: 34, move: MOVES_DATABASE.superFang },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.swift },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
    ],
  },
};
