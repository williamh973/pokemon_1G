import { checkDialogBoxShakeAnimation } from "../../dialogBox/dialogBoxShakeAnimation.gameplay.js";
import { deductStatHP } from "../volatiles/deductStatHP.gameplay.js";
import { calculateMoveDamages } from "./calculateDamages.gameplay.js";
import { calculateCriticalHit } from "./criticalHit/calculateCriticalHit.gameplay.js";

export const applyMoveDamage = (turnManager, action, weather) => {
  const criticalHitResult = calculateCriticalHit(action);
  const moveDamagesResult = calculateMoveDamages(
    turnManager,
    action,
    criticalHitResult.CC,
    weather
  );

  const { TYPE1, TYPE2 } = moveDamagesResult.efficiencies;
  const efficiency = TYPE1 * TYPE2;
  const move = action.move;
  const target = action.target;

  console.log(
    `[EFFICACITÉ] ${move.name} | sur TYPE1 : ${moveDamagesResult.efficiencies.TYPE1} | TYPE2 : ${moveDamagesResult.efficiencies.TYPE2} | résultat : ${efficiency}`
  );
  console.log(
    "[DÉGATS] ",
    move.name,
    " | dommages infligés ",
    moveDamagesResult.damages,
    " | résultat formule basique ",
    moveDamagesResult.basicDamage,
    " | dommages spéciaux ",
    moveDamagesResult.variableDamage,
    " | cible touché par un OHKO ? ",
    moveDamagesResult.wasHitByOHKO
  );

  console.log(
    "[Coup Critique] ",
    "taux : ",
    criticalHitResult.CC,
    "| Coup Critique ? ",
    criticalHitResult.isCriticalHit
  );

  if (move.power > 0 && efficiency > 0)
    deductStatHP(target, moveDamagesResult.damages);

  turnManager.isDamageApplied = true;

  if (
    move.power > 0 &&
    target === turnManager.battleManager.currentPlayerPokemon
  )
    checkDialogBoxShakeAnimation(
      turnManager.battleManager,
      moveDamagesResult.damages
    );

  return {
    moveDamagesResult,
    criticalHitResult,
    efficiency,
  };
};
