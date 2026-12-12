import { calculateBasicDamage } from "./basical/formulas/calculateBasicDamage.gameplay.js";
import { calculateType } from "./basical/formulas/calculateType.gameplay.js";
import { calculateSpecialDamage } from "./variable/calculateSpecialDamage.gameplay.js";

export const calculateMoveDamages = (turnManager, action, CC, weather) => {
  let damages = null;
  let wasHitByOHKO = false;

  const move = action.move;
  const moveEffect = move?.effect;
  const target = action.target;

  const OHKO = move.effect?.type === "OHKO";

  const TYPE1 = calculateType(action, target.types[0]);
  const TYPE2 = calculateType(action, target.types[1]);

  const getBasicDamages = calculateBasicDamage(
    turnManager,
    action,
    CC,
    weather,
    moveEffect,
    TYPE1,
    TYPE2
  );

  const isVariableDamage = moveEffect?.type === "VARIABLE_DAMAGE";
  const isStaticDamage = moveEffect?.type === "STATIC_DAMAGE";

  const isLevelBased = isVariableDamage && moveEffect.specificity === "LEVEL";

  const getSpecialDamages =
    isLevelBased || isStaticDamage
      ? calculateSpecialDamage(action, moveEffect)
      : null;

  if (getSpecialDamages !== null) damages = getSpecialDamages;
  else damages = getBasicDamages;

  if (OHKO) {
    wasHitByOHKO = true;
    damages = target.stats.hp;
  }

  damages = 3; // ONLY DEV

  return {
    basicDamage: getBasicDamages,
    variableDamage: getSpecialDamages,
    damages,
    efficiencies: { TYPE1, TYPE2 },
    wasHitByOHKO,
  };
};
