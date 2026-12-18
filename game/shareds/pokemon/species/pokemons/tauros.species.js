import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const TAUROS_SPECIES = {
  id: "tauros",
  pokedexId: "128",
  name: "TAUROS",
  types: ["NORMAL"],
  femaleRate: 0,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 211,
  baseStats: {
    hp: 75,
    attack: 100,
    defense: 95,
    specialAtt: 40,
    specialDef: 70,
    speed: 110,
  },
  animations: {
    idle: {
      front: "tauros_front_idle",
      back: "tauros_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 4, move: MOVES_DATABASE.tailWhip },
      { level: 13, move: MOVES_DATABASE.hornAttack },
      { level: 34, move: MOVES_DATABASE.rest },
      { level: 43, move: MOVES_DATABASE.thrash },
      { level: 53, move: MOVES_DATABASE.takeDown },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.hornDrill }, // CT07
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.iceBeam }, // CT13
      { move: MOVES_DATABASE.blizzard }, // CT14
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.thunderBolt }, // CT24
      { move: MOVES_DATABASE.thunder }, // CT25
      { move: MOVES_DATABASE.earthquake }, // CT26
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.fireBlast }, // CT38
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.strength }, // CS04
    ],
  },
};
