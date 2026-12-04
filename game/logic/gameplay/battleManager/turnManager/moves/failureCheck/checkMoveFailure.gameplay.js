import { DIALOGS_DATABASE } from "../../../../../../shareds/dialogs/dialogs.database.js";
import { dreamEaterFailure } from "./moves/dreamEaterFailure.gameplay.js";
import { leechSeekFailure } from "./moves/leechSeekFailure.gameplay.js";

export const checkMoveFailure = (turnManager, sequence) => {
  const action = turnManager.currentAction;
  const move = action.move;

  const target = move.effect?.condition?.selfTarget
    ? action.pokemon
    : action.target;

  if (dreamEaterFailure(turnManager, sequence, move, target)) return true;

  if (leechSeekFailure(turnManager, sequence, move, target)) return true;

  return false;
};
