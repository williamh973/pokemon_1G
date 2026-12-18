import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const SQUIRTLE_SPECIES = {
  id: "squirtle",
  pokedexId: "007",
  name: "CARAPUCE",
  types: ["WATER"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 66,
  baseStats: {
    hp: 44,
    attack: 48,
    defense: 65,
    specialAtt: 50,
    specialDef: 64,
    speed: 43,
  },
  animations: {
    idle: {
      front: "squirtle_front_idle",
      back: "squirtle_back_idle",
    },
  },
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.tailWhip },
      { level: 8, move: MOVES_DATABASE.bubble },
      { level: 15, move: MOVES_DATABASE.watergun },
      { level: 22, move: MOVES_DATABASE.bite },
      { level: 28, move: MOVES_DATABASE.withdraw },
      { level: 35, move: MOVES_DATABASE.skullBash },
      { level: 42, move: MOVES_DATABASE.hydroPump },
      { level: 47, move: MOVES_DATABASE.irondefense },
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
