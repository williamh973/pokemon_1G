import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MR_MIME_SPECIES = {
  id: "mrmime",
  pokedexId: "122",
  name: "M. MIME",
  types: ["PSYCHIC"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 136,
  baseStats: {
    hp: 40,
    attack: 45,
    defense: 65,
    specialAtt: 100,
    specialDef: 120,
    speed: 90,
  },
  animations: {
    idle: {
      front: "mrmime_front_idle",
      back: "mrmime_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.acid },
      { level: 1, move: MOVES_DATABASE.barrier },
      { level: 5, move: MOVES_DATABASE.confusion },
      { level: 12, move: MOVES_DATABASE.meditate },
      { level: 15, move: MOVES_DATABASE.doubleSlap },
      { level: 19, move: MOVES_DATABASE.lightScreen },
      { level: 19, move: MOVES_DATABASE.reflect },
      { level: 29, move: MOVES_DATABASE.psybeam },
      { level: 43, move: MOVES_DATABASE.psychic },
    ],
    tmhm: [
      { move: MOVES_DATABASE.megaPunch }, // CT01
      { move: MOVES_DATABASE.megaKick }, // CT05
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.submission }, // CT17
      { move: MOVES_DATABASE.counter }, // CT18
      { move: MOVES_DATABASE.seismictoss }, // CT19
      { move: MOVES_DATABASE.solarBeam }, // CT22
      { move: MOVES_DATABASE.thunderBolt }, // CT24
      { move: MOVES_DATABASE.thunder }, // CT25
      { move: MOVES_DATABASE.psychic }, // CT29
      { move: MOVES_DATABASE.teleport }, // CT30
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.metronome }, // CT35
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.thunderWave }, // CT45
      { move: MOVES_DATABASE.psywave }, // CT46
      { move: MOVES_DATABASE.flash }, // CS05
    ],
  },
};
