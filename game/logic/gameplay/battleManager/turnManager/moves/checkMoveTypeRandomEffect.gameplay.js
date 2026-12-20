import { MOVES_DATABASE } from "../../../../../shareds/pokemon/moves/moves.database.js";

export const checkMoveTypeRandomEffect = (turnManager, sequence, action) => {
  turnManager.isRandomMoveEffectProcessed = true;

  const allMoves = Object.values(MOVES_DATABASE);

  action.move = allMoves[Math.floor(Math.random() * allMoves.length)];

  turnManager.executeMove(sequence, action);
};
