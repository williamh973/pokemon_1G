import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const SNORLAX_SPECIES = {
  id: "snorlax",
  pokedexId: "143",
  name: "RONFLEX",
  types: ["NORMAL"],
  femaleRate: 12.5,
  catchRate: 25,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 154,
  baseStats: {
    hp: 160,
    attack: 110,
    defense: 65,
    specialAtt: 65,
    specialDef: 110,
    speed: 30,
  },
  animations: {
    idle: {
      front: "snorlax_front_idle",
      back: "snorlax_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.tackle },
      { level: 10, move: MOVES_DATABASE.defensecurl },
      { level: 19, move: MOVES_DATABASE.headbutt },
      { level: 28, move: MOVES_DATABASE.rest },
      { level: 33, move: MOVES_DATABASE.bodySlam },
      { level: 51, move: MOVES_DATABASE.hyperBeam },
    ],
    tmhm: [
      { move: MOVES_DATABASE.megaPunch }, // CT01
      { move: MOVES_DATABASE.megaKick }, // CT05
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.bubbleBeam }, // CT11
      { move: MOVES_DATABASE.watergun }, // CT12
      { move: MOVES_DATABASE.iceBeam }, // CT13
      { move: MOVES_DATABASE.blizzard }, // CT14
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.payday }, // CT16
      { move: MOVES_DATABASE.submission }, // CT17
      { move: MOVES_DATABASE.counter }, // CT18
      { move: MOVES_DATABASE.seismictoss }, // CT19
      { move: MOVES_DATABASE.solarBeam }, // CT22
      { move: MOVES_DATABASE.thunderBolt }, // CT24
      { move: MOVES_DATABASE.thunder }, // CT25
      { move: MOVES_DATABASE.earthquake }, // CT26
      { move: MOVES_DATABASE.psychic }, // CT29
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.metronome }, // CT35
      { move: MOVES_DATABASE.selfDestruct }, // CT36
      { move: MOVES_DATABASE.fireBlast }, // CT38
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.psywave }, // CT46
      { move: MOVES_DATABASE.rockSlide }, // CT48
      { move: MOVES_DATABASE.surf }, // CS03
      { move: MOVES_DATABASE.strength }, // CS04
    ],
  },
};
