import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const OMASTAR_SPECIES = {
  id: "omastar",
  pokedexId: "139",
  name: "AMONISTAR",
  types: ["ROCK", "WATER"],
  femaleRate: 12.5,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 199,
  baseStats: {
    hp: 70,
    attack: 60,
    defense: 125,
    specialAtt: 115,
    specialDef: 70,
    speed: 55,
  },
  animations: {
    idle: {
      front: "omastar_front_idle",
      back: "omastar_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.constrict },
      { level: 1, move: MOVES_DATABASE.watergun },
      { level: 1, move: MOVES_DATABASE.withdraw },
      { level: 13, move: MOVES_DATABASE.bite },
      { level: 19, move: MOVES_DATABASE.watergun },
      { level: 31, move: MOVES_DATABASE.leer },
      { level: 40, move: MOVES_DATABASE.spikeCannon },
      { level: 55, move: MOVES_DATABASE.ancientPower },
      { level: 65, move: MOVES_DATABASE.hydroPump },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic }, // CT06
      { move: MOVES_DATABASE.hornDrill }, // CT07
      { move: MOVES_DATABASE.bodySlam }, // CT08
      { move: MOVES_DATABASE.takeDown }, // CT09
      { move: MOVES_DATABASE.doubleEdge }, // CT10
      { move: MOVES_DATABASE.bubbleBeam }, // CT11
      { move: MOVES_DATABASE.watergun }, // CT12
      { move: MOVES_DATABASE.iceBeam }, // CT13
      { move: MOVES_DATABASE.blizzard }, // CT14
      { move: MOVES_DATABASE.hyperBeam }, // CT15
      { move: MOVES_DATABASE.submission }, // CT17
      { move: MOVES_DATABASE.seismictoss }, // CT19
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.surf }, // CS03
    ],
  },
};
