import { DIALOGS_DATABASE } from "../../../../../shareds/dialogs/dialogs.database.js";

export const checkMoveMirrorEffect = (turnManager, sequence, action) => {
  const pokemon = action.pokemon;
  const target = action.target;
  const targetLastMove = target.lastMove;

  if (!targetLastMove) {
    turnManager.battleManager.openDialogBox(
      DIALOGS_DATABASE.BATTLE_DIALOGS.pokemonMissMove(
        pokemon.name,
        pokemon.trainerId
      )
    );
    console.log("[MIRROR] a raté car pas de targetLastMove");
    turnManager.wait(
      60,
      () => {
        turnManager.onActionFinished(sequence);
      },
      turnManager.state
    );

    return;
  }

  turnManager.isMirrorMoveEffectProcessed = true;

  action.move = targetLastMove;

  turnManager.executeMove(sequence, action);

  return true;
};
