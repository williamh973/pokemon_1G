import { randomBetween } from "../../../../../../../../shareds/utils/math/math.utils.js";
import { getStatStageMultiplier } from "../../../../statStages/getStatStageMultiplier.gameplay.js";
import { calculateSpecialDamage } from "../../variable/calculateSpecialDamage.gameplay.js";
import { calculateMod1 } from "./calculateMod1.gameplay.js";
import { calculateMod3 } from "./calculateMod3.gameplay.js";
import { checkStab } from "./checkStab.gameplay.js";

const getMovePower = (action, moveEffect) => {
  if (moveEffect?.type === "VARIABLE_DAMAGE")
    return calculateSpecialDamage(action, moveEffect);

  return action.move.power;
};

export const calculateBasicDamage = (
  turnManager,
  action,
  CC,
  weather,
  moveEffect,
  type1,
  type2
) => {
  const pokemon = action.pokemon;
  const pokemonLevel = action.pokemon.level;
  const move = action.move;
  const movePower = getMovePower(action, moveEffect);
  const target = action.target;

  const isPhysical = move.class.includes("PHYSICAL");
  const screenKey = isPhysical ? "reflect" : "lightScreen";

  const MOD1 = calculateMod1(action, weather, turnManager, screenKey);
  const MOD2 = 1;
  const MOD3 = calculateMod3();
  const STAB = checkStab(move, pokemon);
  const RAND = randomBetween(117, 155);

  const attackStage =
    pokemon.statStages[isPhysical ? "attack" : "specialAtt"] ?? 0;
  const defenseStage =
    target.statStages[isPhysical ? "defense" : "specialDef"] ?? 0;

  const attack =
    pokemon.stats[isPhysical ? "attack" : "specialAtt"] *
    getStatStageMultiplier(attackStage);

  const defense =
    target.stats[isPhysical ? "defense" : "specialDef"] *
    getStatStageMultiplier(defenseStage);

  console.log("[DÉGATS] ", move.name, " | détails formule basique : ", {
    level: pokemonLevel,
    power: movePower,
    attack,
    defense,
    MOD1,
    CC,
    MOD2,
    RAND,
    STAB,
    type1,
    type2,
    MOD3,
    weather,
  });

  return Math.floor(
    (((((((pokemonLevel * 2) / 5 + 2) * movePower * attack) / 50 / defense) *
      MOD1 +
      2) *
      CC *
      MOD2 *
      RAND) /
      100) *
      STAB *
      type1 *
      type2 *
      MOD3
  );
};
