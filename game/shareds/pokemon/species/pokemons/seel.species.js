import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const SEEL_SPECIES = {
  id: "seel",
  pokedexId: "086",
  name: "OTARIA",
  types: ["WATER"],
  femaleRate: 50,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 100,
  baseStats: {
    hp: 65,
    attack: 45,
    defense: 55,
    specialAtt: 45,
    specialDef: 70,
    speed: 45,
  },
  animations: {
    idle: {
      front: "seel_front_idle",
      back: "seel_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 34,
      target: "dewgong",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.headbutt },
      { level: 30, move: MOVES_DATABASE.growl },
      { level: 35, move: MOVES_DATABASE.auroraBeam },
      { level: 40, move: MOVES_DATABASE.rest },
      { level: 45, move: MOVES_DATABASE.takeDown },
      { level: 50, move: MOVES_DATABASE.iceBeam },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.hornDrill },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.payday },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.surf },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
