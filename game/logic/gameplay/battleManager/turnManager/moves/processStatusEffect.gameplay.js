import { DIALOGS_DATABASE } from "../../../../../shareds/dialogs/dialogs.database.js";
import { randomBetween } from "../../../../../shareds/utils/math/math.utils.js";
import { POKEMON_STATUS } from "../../../pokemon/status/pokemonStatus.state.js";
import { handlerStatusEffectDialogs } from "../handlerDialogs/status/handlerStatusEffectDialogs.gameplay.js";
import { applyStatusEffect } from "./applyStatusEffect.gameplay.js";
import { calculateType } from "./damages/basical/formulas/calculateType.gameplay.js";

export const processStatusEffect = (turnManager, sequence, action) => {
  if (turnManager.isStatusEffectProcessed) return false;

  const moveEffect = action.move.effect;
  const moveEffects = action.move?.effects ?? null;

  const effectConsequence = moveEffect?.consequence;
  const target = moveEffect?.selfTarget ? action.pokemon : action.target;

  const TYPE1 = calculateType(action, target.types[0]);
  const TYPE2 = calculateType(action, target.types[1]);
  const efficiency = TYPE1 * TYPE2;

  if (efficiency === 0) return false;

  const statusEffectResult = applyStatusEffect(
    moveEffect,
    moveEffects,
    target,
    effectConsequence
  );

  if (statusEffectResult?.isAffected) {
    turnManager.isStatusEffectProcessed = true;

    target.status = statusEffectResult.status;

    if (target.status === POKEMON_STATUS.SLEEP) {
      target.status = statusEffectResult.status;

      target.sleepTurns = randomBetween(
        moveEffect.minCount ?? effectConsequence.minCount,
        moveEffect.maxCount ?? effectConsequence.maxCount
      );
    }

    handlerStatusEffectDialogs(turnManager.battleManager, statusEffectResult);

    turnManager.waitForAction(() => {
      turnManager.checkActionAnimationFinished(sequence, action);
    }, turnManager.state);

    return true;
  }

  if (
    statusEffectResult?.reason === "ALREADY_STATUS" &&
    statusEffectResult?.pokemon.status === POKEMON_STATUS.SLEEP &&
    action.move.effect?.status === POKEMON_STATUS.SLEEP
  ) {
    turnManager.isStatusEffectProcessed = true;

    turnManager.battleManager.openDialogBox(
      DIALOGS_DATABASE.BATTLE_DIALOGS.alreadyAsleep(
        statusEffectResult.pokemon.name,
        statusEffectResult.pokemon.trainerId
      )
    );

    console.log(
      DIALOGS_DATABASE.BATTLE_DIALOGS.alreadyAsleep(
        statusEffectResult.pokemon.name,
        statusEffectResult.pokemon.trainerId
      )
    );

    turnManager.waitForAction(() => {
      turnManager.onActionFinished(sequence);
    }, turnManager.state);

    return true;
  }

  return false;
};
