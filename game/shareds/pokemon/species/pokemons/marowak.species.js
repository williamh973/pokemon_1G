import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MAROWAK_SPECIES = {
  id: "marowak",
  pokedexId: "105",
  name: "OSSATUEUR",
  types: ["GROUND"],
  femaleRate: 50,
  catchRate: 75,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 124,
  baseStats: {
    hp: 60,
    attack: 80,
    defense: 110,
    specialAtt: 50,
    specialDef: 80,
    speed: 45,
  },
  animations: {
    idle: {
      front: "marowak_front_idle",
      back: "marowak_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.boneClub },
      { level: 25, move: MOVES_DATABASE.leer },
      { level: 33, move: MOVES_DATABASE.focusEnergy },
      { level: 41, move: MOVES_DATABASE.thrash },
      { level: 48, move: MOVES_DATABASE.bonemerang },
    ],
    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.megaKick },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.takeDown },
      { move: MOVES_DATABASE.doubleEdge },
      { move: MOVES_DATABASE.bubbleBeam },
      { move: MOVES_DATABASE.watergun },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.submission },
      { move: MOVES_DATABASE.counter },
      { move: MOVES_DATABASE.seismictoss },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.dig },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
