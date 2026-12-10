export const calculateSpecialDamage = (action, moveEffect) => {
  const pokemonLevel = action.pokemon.level;
  const targetWeightKg = parseInt(action.target.weight);

  switch (moveEffect?.type) {
    case "VARIABLE_DAMAGE":
      switch (moveEffect.specificity) {
        case "LEVEL":
          return Math.floor(
            Math.max(
              1,
              Math.min(
                255,
                Math.floor((pokemonLevel * (Math.random() * 255)) / 10)
              )
            )
          );
        case "WEIGHT":
          // damages en HP, il faut intégrer la valeur à la formule de damages basique
          if (targetWeightKg < 10) return 20;
          if (targetWeightKg < 25) return 40;
          if (targetWeightKg < 50) return 60;
          if (targetWeightKg < 100) return 80;
          if (targetWeightKg < 200) return 100;
          return 120;
      }
      break;

    case "STATIC_DAMAGE":
      if (moveEffect.amount) return moveEffect.amount;

      switch (moveEffect.specificity) {
        case "LEVEL":
          return pokemonLevel;

        default:
          break;
      }
    default:
      break;
  }

  return null;
};
