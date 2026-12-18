import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const SLOWPOKE_SPECIES = {
  id: "slowpoke",
  pokedexId: "079",
  name: "RAMOLOSS",
  types: ["WATER", "PSYCHIC"],
  femaleRate: 50,
  catchRate: 190,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 99,
  baseStats: {
    hp: 90,
    attack: 65,
    defense: 65,
    specialAtt: 40,
    specialDef: 40,
    speed: 15,
  },
  animations: {
    idle: {
      front: "slowpoke_front_idle",
      back: "slowpoke_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 37,
      target: "slowbro",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 6, move: MOVES_DATABASE.growl },
      { level: 15, move: MOVES_DATABASE.watergun },
      { level: 20, move: MOVES_DATABASE.confusion },
      { level: 29, move: MOVES_DATABASE.disable },
      { level: 34, move: MOVES_DATABASE.headbutt },
      { level: 48, move: MOVES_DATABASE.psychic },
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
    ],
  },
};
