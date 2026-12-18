import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const PINSIR_SPECIES = {
  id: "pinsir",
  pokedexId: "127",
  name: "SCARABRUTE",
  types: ["BUG"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 200,
  baseStats: {
    hp: 65,
    attack: 125,
    defense: 100,
    specialAtt: 55,
    specialDef: 70,
    speed: 85,
  },
  animations: {
    idle: {
      front: "pinsir_front_idle",
      back: "pinsir_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.viceGrip },
      { level: 1, move: MOVES_DATABASE.focusEnergy },
      { level: 7, move: MOVES_DATABASE.bind },
      { level: 13, move: MOVES_DATABASE.seismictoss },
      { level: 19, move: MOVES_DATABASE.harden },
      { level: 37, move: MOVES_DATABASE.guillotine },
      { level: 43, move: MOVES_DATABASE.submission },
      { level: 49, move: MOVES_DATABASE.swordsDance },
    ],
    tmhm: [
      { move: MOVES_DATABASE.swordsDance }, // CT03
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.submission }, // CT17
      { move: MOVES_DATABASE.seismictoss }, // CT19
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.cut }, // CS01
      { move: MOVES_DATABASE.strength }, // CS04
    ],
  },
};
