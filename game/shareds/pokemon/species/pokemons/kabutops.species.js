import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const KABUTOPS_SPECIES = {
  id: "kabutops",
  pokedexId: "141",
  name: "KABUTOPS",
  types: ["ROCK", "WATER"],
  femaleRate: 12.5,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 201,
  baseStats: {
    hp: 60,
    attack: 115,
    defense: 105,
    specialAtt: 65,
    specialDef: 70,
    speed: 80,
  },
  animations: {
    idle: {
      front: "kabutops_front_idle",
      back: "kabutops_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.scratch },
      { level: 1, move: MOVES_DATABASE.harden },
      { level: 1, move: MOVES_DATABASE.absorb },
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 13, move: MOVES_DATABASE.absorb },
      { level: 19, move: MOVES_DATABASE.leer },
      { level: 31, move: MOVES_DATABASE.sandAttack },
      { level: 40, move: MOVES_DATABASE.slash },
      { level: 55, move: MOVES_DATABASE.megaDrain },
      { level: 65, move: MOVES_DATABASE.ancientPower },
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
