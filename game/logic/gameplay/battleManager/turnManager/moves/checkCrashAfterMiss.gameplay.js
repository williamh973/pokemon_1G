import { DIALOGS_DATABASE } from "../../../../../shareds/dialogs/dialogs.database.js";
import { deductStatHP } from "./volatiles/deductStatHP.gameplay.js";

const crash = (turnManager, pokemon, crashDamages, action, sequence) => {
  turnManager.battleManager.openDialogBox(
    DIALOGS_DATABASE.BATTLE_DIALOGS.crash(pokemon.name, pokemon.trainerId)
  );

  turnManager.battleManager.game.canvas.startShake(400, 15);
  deductStatHP(pokemon, crashDamages);

  turnManager.waitForAction(() => {
    const waitForCrashAnimation = () => {
      if (!turnManager.battleManager.isHpAnimationFinished(pokemon)) {
        turnManager.wait(0, waitForCrashAnimation, turnManager.state);
        return;
      }

      if (pokemon.stats.hp <= 0) {
        turnManager.handleTargetKO(action);
        return;
      }

      turnManager.onActionFinished(sequence);
    };

    turnManager.wait(0, waitForCrashAnimation, turnManager.state);
  }, turnManager.state);
};

export const checkCrashAfterMiss = (turnManager, action, sequence) => {
  const move = action.move;
  const crashRate = move.consequenceFailure?.rate;

  if (crashRate == null) return false;

  const pokemon = action.pokemon;
  const crashDamages = Math.floor((pokemon.stats.maxHp * crashRate) / 100);

  turnManager.waitForAction(() => {
    crash(turnManager, pokemon, crashDamages, action, sequence);
  }, turnManager.state);

  return true;
};
