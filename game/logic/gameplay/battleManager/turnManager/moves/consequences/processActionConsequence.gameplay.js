import { checkNeedsToRecharge } from "./checkNeedsToRecharge.gameplay.js";

export const processActionConsequence = (turnManager, sequence, action) => {
  if (checkNeedsToRecharge(turnManager, sequence, action)) return true;
};
