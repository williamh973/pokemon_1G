import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const ONIX_SPECIES = {
  id: "onix",
  pokedexId: "095",
  name: "ONIX",
  types: ["ROCK", "GROUND"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 77,
  baseStats: {
    hp: 35,
    attack: 45,
    defense: 160,
    specialAtt: 30,
    specialDef: 45,
    speed: 70,
  },
  animations: {
    idle: {
      front: "onix_front_idle",
      back: "onix_back_idle",
    },
  },
  evolutions: [{ method: "metal_skin", level: 0, target: "steelix" }],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.bind },
      { level: 1, move: MOVES_DATABASE.rockThrow },
      { level: 6, move: MOVES_DATABASE.harden },
      { level: 15, move: MOVES_DATABASE.screech },
      { level: 24, move: MOVES_DATABASE.rockSlide },
      { level: 30, move: MOVES_DATABASE.slam },
      { level: 36, move: MOVES_DATABASE.dig },
      { level: 42, move: MOVES_DATABASE.earthquake },
      { level: 55, move: MOVES_DATABASE.irontail },
      { level: 67, move: MOVES_DATABASE.earthpower },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.fissure },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.mirrorMove },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rockSlide },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
