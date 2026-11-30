export const getSpriteViewer = (turnManager, pokemon) => {
  if (turnManager.viewers.front.slot.content === pokemon)
    turnManager.pokemonViewer = turnManager.viewers.front;
  else turnManager.pokemonViewer = turnManager.viewers.back;
};
