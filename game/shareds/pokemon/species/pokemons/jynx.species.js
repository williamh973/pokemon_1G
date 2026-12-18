import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const JYNX_SPECIES = {
  id: "jynx",
  pokedexId: "124",
  name: "LIPPOUTOU",
  types: ["ICE", "PSYCHIC"],
  femaleRate: 100,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 137,
  baseStats: {
    hp: 65,
    attack: 50,
    defense: 35,
    specialAtt: 115,
    specialDef: 95,
    speed: 95,
  },
  animations: {
    idle: {
      front: "jynx_front_idle",
      back: "jynx_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.acid },
      { level: 1, move: MOVES_DATABASE.lick },
      { level: 9, move: MOVES_DATABASE.lovelyKiss },
      { level: 21, move: MOVES_DATABASE.doubleSlap },
      { level: 25, move: MOVES_DATABASE.icePunch },
      { level: 51, move: MOVES_DATABASE.bodySlam },
      { level: 67, move: MOVES_DATABASE.blizzard },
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
      { move: MOVES_DATABASE.submission }, // CT17
      { move: MOVES_DATABASE.counter }, // CT18
      { move: MOVES_DATABASE.seismictoss }, // CT19
      { move: MOVES_DATABASE.psychic }, // CT29
      { move: MOVES_DATABASE.teleport }, // CT30
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.metronome }, // CT35
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.psywave }, // CT46
    ],
  },
};
