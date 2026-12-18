import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const RAYQUAZA_SPECIES = {
  id: "rayquaza",
  pokedexId: "384",
  name: "RAYQUAZA",
  types: ["DRAGON", "FLYING"],
  femaleRate: 0,
  catchRate: 3,
  growthRate: GROWTH_RATES_DATABASE.SLOW,
  baseExp: 220,
  baseStats: {
    hp: 105,
    attack: 150,
    defense: 90,
    specialAtt: 150,
    specialDef: 90,
    speed: 95,
  },
  animations: {
    idle: {
      front: "rayquaza_front_idle",
      back: "rayquaza_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.bite },
      { level: 5, move: MOVES_DATABASE.glare },
      { level: 15, move: MOVES_DATABASE.ancientPower },
      { level: 20, move: MOVES_DATABASE.agility },
      { level: 30, move: MOVES_DATABASE.fly },
      { level: 40, move: MOVES_DATABASE.rest },
      { level: 50, move: MOVES_DATABASE.extremespeed },
      { level: 65, move: MOVES_DATABASE.hyperBeam },
      { level: 75, move: MOVES_DATABASE.dragonascent },
    ],
    tmhm: [
      { move: MOVES_DATABASE.auroraBeam },
      { move: MOVES_DATABASE.roar },
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.iceBeam },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.blizzard },
      { move: MOVES_DATABASE.reflect },
      { move: MOVES_DATABASE.solarBeam },
      { move: MOVES_DATABASE.irontail },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.earthquake },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.flamethrower },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.fly },
      { move: MOVES_DATABASE.surf },
      { move: MOVES_DATABASE.strength },
      { move: MOVES_DATABASE.waterfall },
    ],
  },
};
