import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const LICKITUNG_SPECIES = {
  id: "lickitung",
  pokedexId: "108",
  name: "EXCELANGUE",
  types: ["NORMAL"],
  femaleRate: 50,
  catchRate: 45,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 127,
  baseStats: {
    hp: 90,
    attack: 55,
    defense: 75,
    specialAtt: 60,
    specialDef: 75,
    speed: 30,
  },
  animations: {
    idle: {
      front: "lickitung_front_idle",
      back: "lickitung_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.lick },
      { level: 7, move: MOVES_DATABASE.supersonic },
      { level: 12, move: MOVES_DATABASE.defensecurl },
      { level: 23, move: MOVES_DATABASE.stomp },
      { level: 29, move: MOVES_DATABASE.wrap },
      { level: 34, move: MOVES_DATABASE.disable },
      { level: 40, move: MOVES_DATABASE.slam },
      { level: 45, move: MOVES_DATABASE.screech },
    ],

    tmhm: [
      { move: MOVES_DATABASE.megaPunch },
      { move: MOVES_DATABASE.swordsDance },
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
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.skullBash },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.cut },
      { move: MOVES_DATABASE.surf },
      { move: MOVES_DATABASE.strength },
    ],
  },
};
