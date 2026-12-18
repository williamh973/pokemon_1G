import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const DRAGONITE_SPECIES = {
  id: "dragonite",
  pokedexId: "149",
  name: "DRACOLOSSE",
  types: ["DRAGON", "FLYING"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 218,
  baseStats: {
    hp: 91,
    attack: 134,
    defense: 95,
    specialAtt: 100,
    specialDef: 100,
    speed: 80,
  },
  animations: {
    idle: {
      front: "dragonite_front_idle",
      back: "dragonite_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.leer },
      { level: 1, move: MOVES_DATABASE.thunderWave },
      { level: 8, move: MOVES_DATABASE.thunderWave },
      { level: 22, move: MOVES_DATABASE.dragonRage },
      { level: 29, move: MOVES_DATABASE.slam },
      { level: 38, move: MOVES_DATABASE.agility },
      { level: 55, move: MOVES_DATABASE.wingAttack },
      { level: 75, move: MOVES_DATABASE.hyperBeam },
    ],
    tmhm: [
      { move: MOVES_DATABASE.razorWind }, // CT02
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
      { move: MOVES_DATABASE.dragonRage }, // CT23
      { move: MOVES_DATABASE.thunderBolt }, // CT24
      { move: MOVES_DATABASE.thunder }, // CT25
      { move: MOVES_DATABASE.doubleTeam }, // CT32
      { move: MOVES_DATABASE.reflect }, // CT33
      { move: MOVES_DATABASE.fireBlast }, // CT38
      { move: MOVES_DATABASE.swift }, // CT39
      { move: MOVES_DATABASE.skullBash }, // CT40
      { move: MOVES_DATABASE.rest }, // CT44
      { move: MOVES_DATABASE.thunderWave }, // CT45
      { move: MOVES_DATABASE.surf }, // CS03
      { move: MOVES_DATABASE.strength }, // CS04
    ],
  },
};
