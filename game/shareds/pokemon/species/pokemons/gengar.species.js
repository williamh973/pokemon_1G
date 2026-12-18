import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const GENGAR_SPECIES = {
  id: "gengar",
  pokedexId: "094",
  name: "ECTOPLASMA",
  types: ["GHOST", "POISON"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_SLOW,
  baseExp: 190,
  baseStats: {
    hp: 60,
    attack: 65,
    defense: 60,
    specialAtt: 130,
    specialDef: 75,
    speed: 110,
  },
  animations: {
    idle: {
      front: "gengar_front_idle",
      back: "gengar_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.hypnosis },
      { level: 1, move: MOVES_DATABASE.lick },
      { level: 16, move: MOVES_DATABASE.nightShade },
      { level: 21, move: MOVES_DATABASE.confuseRay },
      { level: 31, move: MOVES_DATABASE.dreamEater },
      { level: 45, move: MOVES_DATABASE.shadowBall },
    ],
    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.megaKick },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.counter },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.psychic },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.metronome },
      { move: MOVES_DATABASE.selfDestruct },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.dreamEater },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.psywave },
      { move: MOVES_DATABASE.explosion },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
