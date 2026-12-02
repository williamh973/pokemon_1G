import { DIALOGS_DATABASE } from "../../../../../shareds/dialogs/dialogs.database.js";
import { deductStatHP } from "./volatiles/deductStatHP.gameplay.js";

export const processMoveConsequence = (
  turnManager,
  action,
  sequence,
  moveDamagesResult
) => {
  if (!action.move.consequence) return false;

  const pokemon = action.pokemon;
  const move = action.move;
  const damages = moveDamagesResult.damages;

  switch (action.move.consequence.type) {
    case "RECHARGE":
      pokemon.volatils.recharge = true;
      break;

    case "BACKWARD":
      const backwardRate = move.consequence?.rate;
      const backwardDamages = Math.floor((damages * backwardRate) / 100);

      turnManager.battleManager.openDialogBox(
        DIALOGS_DATABASE.BATTLE_DIALOGS.backward(
          pokemon.name,
          pokemon.trainerId
        )
      );

      turnManager.waitForAction(() => {
        deductStatHP(pokemon, backwardDamages);
      }, turnManager.state);

      break;

    case "SELF_DESTRUCT":
      turnManager.waitForAction(() => {
        deductStatHP(pokemon, pokemon.stats.hp);
        turnManager.checkActionAnimationFinished(sequence, action);
      }, turnManager.state);
      break;

    default:
      return false;
  }
};
