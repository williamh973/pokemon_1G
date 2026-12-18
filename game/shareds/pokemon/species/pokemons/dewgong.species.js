import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const DEWGONG_SPECIES = {
  id: "dewgong",
  pokedexId: "087",
  name: "LAMANTINE",
  types: ["WATER", "ICE"],
  femaleRate: 50,
  catchRate: 75,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 176,
  baseStats: {
    hp: 90,
    attack: 70,
    defense: 80,
    specialAtt: 70,
    specialDef: 95,
    speed: 70,
  },
  animations: {
    idle: {
      front: "dewgong_front_idle",
      back: "dewgong_back_idle",
    },
  },
  evolutions: [],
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
      { move: MOVES_DATABASE.hyperBeam },
    ],
  },
};
