import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const BULBASAUR_SPECIES = {
  id: "bulbasaur",
  pokedexId: "001",
  name: "BULBIZARRE",
  types: ["GRASS", "POISON"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 64,
  baseStats: {
    hp: 45,
    attack: 49,
    defense: 49,
    specialAtt: 65,
    specialDef: 65,
    speed: 45,
  },
  animations: {
    idle: {
      front: "bulbasaur_front_idle",
      back: "bulbasaur_back_idle",
    },
  },
  evolutions: [{ method: "level", level: 16, target: "ivysaur" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 4, move: MOVES_DATABASE.growl },
      { level: 7, move: MOVES_DATABASE.leechSeed },
      { level: 10, move: MOVES_DATABASE.vineWhip },
      { level: 15, move: MOVES_DATABASE.poisonPowder },
      { level: 20, move: MOVES_DATABASE.sleepPowder },
      { level: 25, move: MOVES_DATABASE.razorLeaf },
      { level: 32, move: MOVES_DATABASE.growth },
      { level: 39, move: MOVES_DATABASE.solarBeam },
    ],
    tmhm: [
      { move: MOVES_DATABASE.swordsDance },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.absorb },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.gigaDrain },
      { move: MOVES_DATABASE.solarBeam },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.cut },
    ],
  },
};
