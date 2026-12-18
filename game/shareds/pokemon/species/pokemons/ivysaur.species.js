import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const IVYSAUR_SPECIES = {
  id: "ivysaur",
  pokedexId: "002",
  name: "HERBIZARRE",
  types: ["GRASS", "POISON"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 142,
  baseStats: {
    hp: 60,
    attack: 62,
    defense: 63,
    specialAtt: 80,
    specialDef: 80,
    speed: 60,
  },
  animations: {
    idle: {
      front: "ivysaur_front_idle",
      back: "ivysaur_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 32, target: "venusaur" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 7, move: MOVES_DATABASE.leechSeed },
      { level: 13, move: MOVES_DATABASE.vineWhip },
      { level: 22, move: MOVES_DATABASE.poisonPowder },
      { level: 30, move: MOVES_DATABASE.razorLeaf },
      { level: 38, move: MOVES_DATABASE.growth },
      { level: 46, move: MOVES_DATABASE.sleepPowder },
      { level: 54, move: MOVES_DATABASE.solarBeam },
    ],
    tmhm: [
      { move: MOVES_DATABASE.swordsDance },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.solarBeam },
      { move: MOVES_DATABASE.mirrorMove },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.bide },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.cut },
    ],
  },
};
