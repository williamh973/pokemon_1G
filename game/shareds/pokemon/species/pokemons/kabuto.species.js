import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const KABUTO_SPECIES = {
  id: "kabuto",
  pokedexId: "140",
  name: "KABUTO",
  types: ["ROCK", "WATER"],
  femaleRate: 12.5,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 119,
  baseStats: {
    hp: 30,
    attack: 80,
    defense: 90,
    specialAtt: 55,
    specialDef: 45,
    speed: 55,
  },
  animations: {
    idle: {
      front: "kabuto_front_idle",
      back: "kabuto_back_idle",
    },
  },
  evolutions: [
    {
      method: "level",
      level: 40,
      target: "kabutops",
    },
  ],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 1, move: MOVES_DATABASE.harden },
      { level: 13, move: MOVES_DATABASE.absorb },
      { level: 19, move: MOVES_DATABASE.leer },
      { level: 31, move: MOVES_DATABASE.sandAttack },
      { level: 49, move: MOVES_DATABASE.megaDrain },
      { level: 55, move: MOVES_DATABASE.ancientPower },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.bubbleBeam }, // CT11
      { move: MOVES_DATABASE.watergun }, // CT12
      { move: MOVES_DATABASE.iceBeam }, // CT13
      { move: MOVES_DATABASE.blizzard }, // CT14
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.surf }, // CS03
    ],
  },
};
