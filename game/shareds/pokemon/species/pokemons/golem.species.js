import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const GOLEM_SPECIES = {
  id: "golem",
  pokedexId: "076",
  name: "GROLEM",
  types: ["DARK"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 177,
  baseStats: {
    hp: 80,
    attack: 110,
    defense: 130,
    specialAtt: 55,
    specialDef: 65,
    speed: 45,
  },
  animations: {
    idle: {
      front: "golem_front_idle",
      back: "golem_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.harden },
      { level: 9, move: MOVES_DATABASE.defensecurl },
      { level: 14, move: MOVES_DATABASE.rockThrow },
      { level: 21, move: MOVES_DATABASE.rockThrow },
      { level: 38, move: MOVES_DATABASE.selfDestruct },
      { level: 45, move: MOVES_DATABASE.earthquake },
      { level: 53, move: MOVES_DATABASE.explosion },
      { level: 62, move: MOVES_DATABASE.doubleEdge },
    ],
    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.megaKick },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.strength },
      { move: MOVES_DATABASE.selfDestruct },
      { move: MOVES_DATABASE.explosion },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.rockSlide },
      { move: MOVES_DATABASE.headbutt },
      { move: MOVES_DATABASE.strength },
      { move: MOVES_DATABASE.roar },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.flamethrower },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.rest },
    ],
  },
};
