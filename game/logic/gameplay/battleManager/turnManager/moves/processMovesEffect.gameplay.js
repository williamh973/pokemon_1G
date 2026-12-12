import { handlerStatStagesEffectDialogs } from "../handlerDialogs/handlerStatStagesEffectDialogs.gameplay.js";
import { handleDisableLastMoveEffectDialogs } from "../handlerDialogs/moves/handleDisableLastMoveEffectDialogs.gameplay.js";
import { handleLeechEffectDialog } from "../handlerDialogs/moves/handleLeechEffectDialog.gameplay.js";
import { handleNegateStatStageChangeDialog } from "../handlerDialogs/moves/handleNegateStatStageChangeDialog.gameplay.js";
import { handlerConfusionEffectDialogs } from "../handlerDialogs/moves/handlerConfusionEffectDialogs.gameplay.js";
import { handlerDrainEffectDialogs } from "../handlerDialogs/moves/handlerDrainEffectDialogs.gameplay.js";
import { handlerFocusEnergyEffectDialogs } from "../handlerDialogs/moves/handlerFocusEnergyEffectDialogs.gameplay.js";
import { handlerTeamProtectDialogs } from "../handlerDialogs/moves/handlerTeamProtectDialogs.gameplay.js";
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

  console.log(
    "[EFFECT] ",
    move.name,
    " | type ",
    move.effect?.type,
    " | résultat de l'application ",
    moveEffectResult
  );

  if (moveEffectResult) {
    turnManager.isMoveEffectProcessed = true;

    switch (move.effect?.type) {
      case "TEAM_PROTECT":
        const isPlayerPokemon = Boolean(moveEffectResult.pokemon?.trainerId);

        if (moveEffectResult.stat === "defense" && isPlayerPokemon)
          turnManager.sides.player.reflect = moveEffectResult.turns;
        else if (moveEffectResult.stat === "defense" && !isPlayerPokemon)
          turnManager.sides.enemy.reflect = moveEffectResult.turns;

        if (moveEffectResult.stat === "specialDef" && isPlayerPokemon)
          turnManager.sides.player.lightScreen = moveEffectResult.turns;
        else if (moveEffectResult.stat === "specialDef" && !isPlayerPokemon)
          turnManager.sides.enemy.lightScreen = moveEffectResult.turns;

        handlerTeamProtectDialogs(turnManager, moveEffectResult, move);
        break;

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
          case "LEECH":
            if (moveEffectResult.isAffected)
              handleLeechEffectDialog(turnManager, target);

            break;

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

    if (moveEffectResult.volatile === "RAMPAGE")
      return turnManager.checkActionAnimationFinished(sequence, action);

    turnManager.waitForAction(() => {
      console.log("Le joueur a validé");

      turnManager.checkActionAnimationFinished(sequence, action);
    }, turnManager.state);

    return true;
  }

  if (move.consequence)
    processMoveConsequence(turnManager, action, sequence, moveDamagesResult);

  return false;
};
