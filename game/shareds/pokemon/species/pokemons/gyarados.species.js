import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";
import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const GYARADOS_SPECIES = {
  id: "gyarados",
  pokedexId: "130",
  name: "LEVIATOR",
  types: ["WATER", "FLYING"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 214,
  baseStats: {
    hp: 95,
    attack: 125,
    defense: 79,
    specialAtt: 60,
    specialDef: 100,
    speed: 81,
  },

  animations: {
    idle: {
      front: "gyarados_front_idle",
      back: "gyarados_back_idle",
    },
  },

  evolutions: [],

  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 1, move: MOVES_DATABASE.bite },
      { level: 20, move: MOVES_DATABASE.bite },
      { level: 25, move: MOVES_DATABASE.dragonRage },
      { level: 32, move: MOVES_DATABASE.leer },
      { level: 41, move: MOVES_DATABASE.hydroPump },
      { level: 52, move: MOVES_DATABASE.hyperBeam },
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
