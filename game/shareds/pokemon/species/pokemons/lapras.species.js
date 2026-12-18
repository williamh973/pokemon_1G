import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const LAPRAS_SPECIES = {
  id: "lapras",
  pokedexId: "131",
  name: "LOKHLASS",
  types: ["WATER", "ICE"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 219,
  baseStats: {
    hp: 130,
    attack: 85,
    defense: 80,
    specialAtt: 85,
    specialDef: 95,
    speed: 60,
  },
  animations: {
    idle: {
      front: "lapras_front_idle",
      back: "lapras_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.growl },
      { level: 1, move: MOVES_DATABASE.sing },
      { level: 1, move: MOVES_DATABASE.watergun },
      { level: 7, move: MOVES_DATABASE.mist },
      { level: 13, move: MOVES_DATABASE.bodySlam },
      { level: 19, move: MOVES_DATABASE.confuseRay },
      { level: 31, move: MOVES_DATABASE.iceBeam },
      { level: 49, move: MOVES_DATABASE.hydroPump },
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
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.dragonRage }, // CT23
      { move: MOVES_DATABASE.thunderBolt }, // CT24
      { move: MOVES_DATABASE.thunder }, // CT25
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.fireBlast }, // CT38
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.surf }, // CS03
      { move: MOVES_DATABASE.strength }, // CS04
    ],
  },
};
