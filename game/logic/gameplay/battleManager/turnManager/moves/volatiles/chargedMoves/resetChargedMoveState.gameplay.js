import { getSpriteViewer } from "../../../../../../../shareds/utils/pokemon/spriteViewer/getSpriteViewer.utils.js";

export const resetChargedMoveState = (turnManager, pokemon) => {
  if (!pokemon) return;

  const initialPosition = pokemon.chargedMove.initialPosition;

  pokemon.chargedMove.move = null;
  pokemon.chargedMove.animationPhase = null;
  pokemon.chargedMove.turnAction = null;

  getSpriteViewer(turnManager, pokemon);

  resetSpriteInitialPositionIfNeeded(
    turnManager.pokemonViewer,
    initialPosition
  );
};

const resetSpriteInitialPositionIfNeeded = (pokemonViewer, initialPosition) => {
  if (!initialPosition || !pokemonViewer?.sprite) return;

  pokemonViewer.sprite.position = {
    x: initialPosition.x,
    y: initialPosition.y,
  };
};
