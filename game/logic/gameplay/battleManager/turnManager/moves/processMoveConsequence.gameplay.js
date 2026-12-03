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

    case "RECOIL":
      const recoilRate = move.consequence?.rate;
      const recoilDamages = Math.max(
        1,
        Math.floor((damages * 10) / recoilRate)
      );

      console.log(
        `pokemon subissant : ${pokemon.name} ${
          pokemon.trainerId ? "" : "ennemi"
        } | HP : ${pokemon.stats.hp} | Recoil Damages : ${recoilDamages}`
      );

      turnManager.waitForAction(() => {
        deductStatHP(pokemon, recoilDamages);
      }, turnManager.state);

      turnManager.battleManager.openDialogBox(
        DIALOGS_DATABASE.BATTLE_DIALOGS.recoil(pokemon.name, pokemon.trainerId)
      );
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
