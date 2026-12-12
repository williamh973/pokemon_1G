import { dreamEaterFailure } from "./moves/dreamEaterFailure.gameplay.js";
import { leechSeekFailure } from "./moves/leechSeekFailure.gameplay.js";
import { teamProtectFailure } from "./moves/teamProtectFailure.gameplay.js";

export const checkMoveFailure = (turnManager, sequence) => {
  const action = turnManager.currentAction;
  const move = action.move;

  const target = move.effect?.condition?.selfTarget
    ? action.pokemon
    : action.target;

  if (dreamEaterFailure(turnManager, sequence, move, target)) return true;

  if (leechSeekFailure(turnManager, sequence, move, target)) return true;

  if (teamProtectFailure(turnManager, sequence, action)) return true;

  return false;
};
