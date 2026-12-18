import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.JS";
import { MOVES_DATABASE } from "../../moves/moves.database.JS";

export const RHYHORN_SPECIES = {
  id: "rhyhorn",
  pokedexId: "111",
  name: "RHINOCORNE",
  types: ["GROUND", "ROCK"],
  femaleRate: 50,
  catchRate: 120,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 135,

  baseStats: {
    hp: 80,
    attack: 85,
    defense: 95,
    specialAtt: 30,
    specialDef: 30,
    speed: 25,
  },

  animations: {
    idle: {
      front: "rhyhorn_front_idle",
      back: "rhyhorn_back_idle",
    },
  },

  evolutions: [
    {
      method: "level",
      level: 42,
      target: "rhydon",
    },
  ],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.hornAttack },
      { level: 30, move: MOVES_DATABASE.stomp },
      { level: 35, move: MOVES_DATABASE.tailWhip },
      { level: 40, move: MOVES_DATABASE.furyAttack },
      { level: 45, move: MOVES_DATABASE.hornDrill },
      { level: 50, move: MOVES_DATABASE.leer },
      { level: 55, move: MOVES_DATABASE.takeDown },
    ],

    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.hornDrill },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.rockSlide },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
