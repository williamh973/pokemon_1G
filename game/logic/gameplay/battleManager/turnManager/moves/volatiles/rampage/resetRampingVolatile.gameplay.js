export const resetRampingVolatile = (pokemon) => {
  pokemon.volatils.isRamping = false;
  pokemon.volatils.rampageTurns = 0;
  pokemon.volatils.lockedMove = null;
};
