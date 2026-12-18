import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const SLOWBRO_SPECIES = {
  id: "slowbro",
  pokedexId: "080",
  name: "FLAGADOSS",
  types: ["WATER", "PSYCHIC"],
  femaleRate: 50,
  catchRate: 75,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 164,
  baseStats: {
    hp: 95,
    attack: 75,
    defense: 110,
    specialAtt: 100,
    specialDef: 80,
    speed: 30,
  },
  animations: {
    idle: {
      front: "slowbro_front_idle",
      back: "slowbro_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 1, move: MOVES_DATABASE.curse },
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.yawn },
      { level: 6, move: MOVES_DATABASE.growl },
      { level: 13, move: MOVES_DATABASE.waterGun },
      { level: 17, move: MOVES_DATABASE.confusion },
      { level: 24, move: MOVES_DATABASE.disable },
      { level: 29, move: MOVES_DATABASE.headbutt },
      { level: 36, move: MOVES_DATABASE.amnesia },
      { level: 37, move: MOVES_DATABASE.withdraw },
      { level: 44, move: MOVES_DATABASE.psychic },
      { level: 55, move: MOVES_DATABASE.psychUp },
    ],
    tmhm: [
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.shadowBall },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.psychic },
      { move: MOVES_DATABASE.flamethrower },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.surf },
      { move: MOVES_DATABASE.strength },
      { move: MOVES_DATABASE.flash },
      { move: MOVES_DATABASE.hyperBeam },
    ],
  },
};
