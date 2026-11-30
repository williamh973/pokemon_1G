import { DIALOGS_DATABASE } from "../../../../../../shareds/dialogs/dialogs.database.js";

export const checkMoveFailure = (turnManager, sequence) => {
  const action = turnManager.currentAction;
  const move = action.move;

  const target = move.effect?.condition?.selfTarget
    ? action.pokemon
    : action.target;

  if (target.status !== move.effect?.condition?.status) {
    turnManager.battleManager.openDialogBox(
      DIALOGS_DATABASE.BATTLE_DIALOGS.dreamEaterNoEffect(
        target.name,
        target.trainerId
      )
    );

    turnManager.waitForAction(() => {
      turnManager.onActionFinished(sequence);
    }, turnManager.state);

    return true;
  }

  return false;
};
