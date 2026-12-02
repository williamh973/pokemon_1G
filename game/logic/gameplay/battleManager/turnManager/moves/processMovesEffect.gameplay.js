import { handlerStatStagesEffectDialogs } from "../handlerDialogs/handlerStatStagesEffectDialogs.gameplay.js";
import { handleDisableLastMoveEffectDialogs } from "../handlerDialogs/moves/handleDisableLastMoveEffectDialogs.gameplay.js";
import { handleNegateStatStageChangeDialog } from "../handlerDialogs/moves/handleNegateStatStageChangeDialog.gameplay.js";
import { handlerConfusionEffectDialogs } from "../handlerDialogs/moves/handlerConfusionEffectDialogs.gameplay.js";
import { handlerDrainEffectDialogs } from "../handlerDialogs/moves/handlerDrainEffectDialogs.gameplay.js";
import { handlerFocusEnergyEffectDialogs } from "../handlerDialogs/moves/handlerFocusEnergyEffectDialogs.gameplay.js";
import { applyMoveEffect } from "./applyMoveEffect.gameplay.js";
import { processMoveConsequence } from "./processMoveConsequence.gameplay.js";

export const processMovesEffect = (
  turnManager,
  moveDamagesResult,
  action,
  sequence
) => {
  if (turnManager.isMoveEffectProcessed) return false;

  const target = action.target;
  const move = action.move;
  const damages = moveDamagesResult.damages;
  const moveEffectResult = applyMoveEffect(damages, action, sequence);

  if (move.effect?.type === "STAT_STAGE" && moveEffectResult === null) {
    turnManager.isMoveEffectProcessed = true;
    return false;
  }

  console.log("moveEffect Result : ", moveEffectResult);

  if (moveEffectResult) {
    turnManager.isMoveEffectProcessed = true;

    switch (move.effect?.type) {
      case "NEGATES_STAT_STAGE_CHANGE":
        handleNegateStatStageChangeDialog(turnManager);
        break;

      case "STAT_STAGE": {
        const results = Array.isArray(moveEffectResult)
          ? moveEffectResult
          : [moveEffectResult];

        let index = 0;

        const showNextDialog = () => {
          if (index >= results.length) {
            turnManager.checkActionAnimationFinished(sequence, action);
            return;
          }

          handlerStatStagesEffectDialogs(
            turnManager.battleManager,
            results[index]
          );

          index++;

          turnManager.waitForAction(showNextDialog, turnManager.state);
        };

        showNextDialog();
        return true;
      }

      case "DRAIN":
        handlerDrainEffectDialogs(
          turnManager.battleManager,
          action,
          moveEffectResult.recoveredHP
        );
        break;

      case "VOLATILE":
        switch (moveEffectResult.volatile) {
          case "DISABLED_LAST_MOVE":
            handleDisableLastMoveEffectDialogs(
              turnManager,
              action,
              moveEffectResult
            );
            break;

          case "CONFUSION":
            handlerConfusionEffectDialogs(
              turnManager.battleManager,
              target,
              moveEffectResult.alreadyConfusing
            );
            break;

          case "FOCUS_ENERGY":
            handlerFocusEnergyEffectDialogs(
              turnManager.battleManager,
              moveEffectResult
            );
            break;

          default:
            break;
        }

        break;

      default:
        break;
    }

    console.log("move effect result: ", moveEffectResult);

    turnManager.waitForAction(() => {
      console.log("Le jeu passe dans le waitForAction de processMovesEffect");

      turnManager.checkActionAnimationFinished(sequence, action);
    }, turnManager.state);

    return true;
  }

  if (move.consequence)
    processMoveConsequence(turnManager, action, sequence, moveDamagesResult);

  return false;
};
