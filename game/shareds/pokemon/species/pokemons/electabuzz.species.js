import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const ELECTABUZZ_SPECIES = {
  id: "electabuzz",
  pokedexId: "125",
  name: "ELEKTEK",
  types: ["ELECTRIC"],
  femaleRate: 25,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 156,
  baseStats: {
    hp: 65,
    attack: 83,
    defense: 57,
    specialAtt: 95,
    specialDef: 85,
    speed: 105,
  },
  animations: {
    idle: {
      front: "electabuzz_front_idle",
      back: "electabuzz_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.quickAttack },
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 1, move: MOVES_DATABASE.lowKik },
      { level: 9, move: MOVES_DATABASE.thunderPunch },
      { level: 17, move: MOVES_DATABASE.lightScreen },
      { level: 25, move: MOVES_DATABASE.swift },
      { level: 36, move: MOVES_DATABASE.screech },
      { level: 47, move: MOVES_DATABASE.thunderBolt },
      { level: 58, move: MOVES_DATABASE.thunder },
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
      { move: MOVES_DATABASE.thunderBolt }, // CT24
      { move: MOVES_DATABASE.thunder }, // CT25
      { move: MOVES_DATABASE.psychic }, // CT29
      { move: MOVES_DATABASE.teleport }, // CT30
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.metronome }, // CT35
      { move: MOVES_DATABASE.swift }, // CT39
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.thunderWave }, // CT45
      { move: MOVES_DATABASE.psywave }, // CT46
      { move: MOVES_DATABASE.strength }, // CS04
      { move: MOVES_DATABASE.flash }, // CS05
    ],
  },
};
