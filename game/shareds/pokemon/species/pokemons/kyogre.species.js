import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const KYOGRE_SPECIES = {
  id: "kyogre",
  pokedexId: "382",
  name: "KYOGRE",
  types: ["WATER"],
  femaleRate: 0,
  catchRate: 3,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 218,
  baseStats: {
    hp: 100,
    attack: 100,
    defense: 90,
    specialAtt: 150,
    specialDef: 140,
    speed: 90,
  },
  animations: {
    idle: {
      front: "kyogre_front_idle",
      back: "kyogre_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.originpulse },
      { level: 5, move: MOVES_DATABASE.leer },
      { level: 15, move: MOVES_DATABASE.ancientPower },
      { level: 20, move: MOVES_DATABASE.bodySlam },
      { level: 35, move: MOVES_DATABASE.iceBeam },
      { level: 45, move: MOVES_DATABASE.hydroPump },
      { level: 50, move: MOVES_DATABASE.rest },
      { level: 65, move: MOVES_DATABASE.doubleEdge },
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
      { move: MOVES_DATABASE.psychic }, // CT29
      { move: MOVES_DATABASE.teleport }, // CT30
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.metronome }, // CT35
      { move: MOVES_DATABASE.selfDestruct }, // CT36
      { move: MOVES_DATABASE.fireBlast }, // CT38
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.thunderWave }, // CT45
      { move: MOVES_DATABASE.psywave }, // CT46
      { move: MOVES_DATABASE.triAttack }, // CT49

      { move: MOVES_DATABASE.strength }, // CS04
    ],
  },
};
