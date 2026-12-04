import { handleLeechEffectDialog } from "../../../handlerDialogs/moves/handleLeechEffectDialog.gameplay.js";
import { TURN_STATES } from "../../../states/turnManager.states.js";
import { deductStatHP } from "../deductStatHP.gameplay.js";

export const processLeechSeedEffect = (turnManager, sequence) => {
  const pokemon = turnManager.currentAction.pokemon;
  console.log(pokemon);
  if (!pokemon.volatils.isLeeched) return;

  const action = turnManager.currentAction;
  const target = turnManager.currentAction.target;
  const pokemonMaxHp = pokemon.stats.maxHp;
  const damages = Math.floor(pokemonMaxHp / 8);

  handleLeechEffectDialog(turnManager, pokemon);

  turnManager.waitForAction(() => {
    sequence.startPokemonActionEffectSequence(action, "VOLATILE", "leechSeed");

    deductStatHP(pokemon, damages);

    target.stats.hp = Math.min(target.stats.hp + damages, target.stats.maxHp);

    if (pokemon.stats.hp <= 0) {
      turnManager.koAction = {
        ...action,
        active: target,
        fainted: pokemon,
      };

      turnManager.state = TURN_STATES.DETERMINE_KO;
      return;
    }
  }, turnManager.state);
};
