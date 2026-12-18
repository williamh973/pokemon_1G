import { GROWTH_RATES_DATABASE } from "../../experience/growthRates/growthRates.database.js";

import { MOVES_DATABASE } from "../../moves/moves.database.js";

export const MUK_SPECIES = {
  id: "muk",
  pokedexId: "089",
  name: "GROTADMORV",
  types: ["POISON"],
  femaleRate: 50,
  catchRate: 75,
  growthRate: GROWTH_RATES_DATABASE.MEDIUM_FAST,
  baseExp: 157,
  baseStats: {
    hp: 105,
    attack: 105,
    defense: 75,
    specialAtt: 65,
    specialDef: 100,
    speed: 50,
  },
  animations: {
    idle: {
      front: "muk_front_idle",
      back: "muk_back_idle",
    },
  },
  evolutions: [],
  learnset: {
    levelUp: [
      { level: 1, move: MOVES_DATABASE.harden },
      { level: 1, move: MOVES_DATABASE.poisonGas },
      { level: 1, move: MOVES_DATABASE.pound },
      { level: 4, move: MOVES_DATABASE.harden },
      { level: 8, move: MOVES_DATABASE.disable },
      { level: 13, move: MOVES_DATABASE.sludge },
      { level: 19, move: MOVES_DATABASE.minimize },
      { level: 26, move: MOVES_DATABASE.screech },
      { level: 34, move: MOVES_DATABASE.acidArmor },
    ],
    tmhm: [
      { move: MOVES_DATABASE.toxic },
      { move: MOVES_DATABASE.bodySlam },
      { move: MOVES_DATABASE.hyperBeam },
      { move: MOVES_DATABASE.megaDrain },
      { move: MOVES_DATABASE.thunderBolt },
      { move: MOVES_DATABASE.thunder },
      { move: MOVES_DATABASE.doubleTeam },
      { move: MOVES_DATABASE.selfDestruct },
      { move: MOVES_DATABASE.fireBlast },
      { move: MOVES_DATABASE.rest },
      { move: MOVES_DATABASE.explosion },
    ],
  },
};
