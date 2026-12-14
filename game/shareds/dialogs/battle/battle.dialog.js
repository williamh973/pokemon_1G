export const BATTLE_DIALOGS = {
  flee: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi\n"} s'enfuit.`,
  sideProtectedBy: (isPlayerPokemon, move) =>
    `Toute l'équipe ${
      isPlayerPokemon ? "\n" : "adverse \n"
    }est protégé par ${move}.`,

  alreadyInfectedByLeechSeed: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "\n" : "ennemi\n"}est déjà infecté.`,

  infectedByLeechSeed: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "\n" : "ennemi\n"}est infecté.`,

  dreamEaterNoEffect: (pokemon, trainerId) =>
    `Mais ${pokemon} ${trainerId ? "\n" : "ennemi\n"}n'est pas endormis.`,

  enabledMove: (move, pokemon, trainerId) =>
    `${move} de ${pokemon}\n${trainerId ? "" : "ennemi "}n'est plus entravé.`,

  disabledMove: (move, pokemon, trainerId) =>
    `${move} de ${pokemon}\n${trainerId ? "" : "ennemi "}est sous entrave.`,

  recoil: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi\n"}se blesse en frappant.`,

  crash: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi\n"}se blesse en tombant.`,

  OHKO: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi\n"}est KO en un coup !`,

  isFrighten: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi\n"}a peur.`,

  recover: (pokemon, trainerId, recoveredHP) =>
    `${pokemon} ${trainerId ? "" : "ennemi\n"}a récupéré ${recoveredHP} PV`,

  razorWind: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}\ncrée un cyclone.`,

  dig: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}\ns'enfonce dans le sol.`,

  shining: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}brille.`,

  setBack: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}prend du recul.`,

  takeOff: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}s'envole.`,

  toBeExhausted: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}est à plat.`,

  superEffective: () => `C'est super efficace !`,

  notVeryEffective: () => `Ce n'est pas très efficace !`,

  ineffective: (pokemon, trainerId) =>
    `Cela n'affecte pas ${pokemon} ${trainerId ? "" : "\nennemi."}`,

  confusedNoMore: (pokemon, trainerId) =>
    `${pokemon}  ${trainerId ? "" : "ennemi "}\nn'est plus confus.`,

  confusionDeals: () => `La confusion lui inflige des\ndégâts.`,

  confusing: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}\nest confus.`,

  becomesConfusing: (pokemon, trainerId) =>
    `Cela rend ${pokemon} \n${trainerId ? "" : "ennemi "}confus.`,

  drain: (pokemon, trainerId) =>
    `La vie de ${pokemon} \n${trainerId ? "" : "ennemi "}est aspiré.`,

  noEffect: () => "Sans effet.",

  boostedByFocusEnergy: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}se gonfle.`,

  criticalHit: () => "Coup critique !",

  thawedOut: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}est dégelé !`,

  wokenUp: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}se réveille !`,

  alreadyAsleep: (pokemon, trainerId) =>
    `Mais ${pokemon} ${trainerId ? "" : "ennemi "}\nest déjà endormis !`,

  processStatus: (pokemon, trainerId, status) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}${status}`,

  statusChanged: (pokemon, trainerId, status) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}\nest ${status} !`,

  statStageReseted: () => `Tout changement de stat\nest annulé.`,

  statStageChanged: (stat, pokemon, trainerId, direction, intensity = "") =>
    `${stat}\nde ${pokemon} ${
      trainerId ? "" : "ennemi "
    }${direction} ${intensity} !`,

  statStageChangedNoMore: (stat, pokemon, trainerId, direction) =>
    `Mais ${stat} de ${pokemon}\n${
      trainerId ? "" : "ennemi "
    }ne peut plus ${direction} !`,

  gainExp: (pokemon, expGained) =>
    `${pokemon} a gagné \n${expGained} points d'EXP !`,

  wildPokemonAddedToPokedex: (wildPokemon) =>
    `${wildPokemon} a été ajouté au pokedex !`,

  playerEscape: () => `Vous prenez la fuite !`,

  executeMoveDialog: (pokemon, trainerId, move) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}utilise\n${move} !`,

  pokemonKO: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}\nest K.O !`,

  pokemonMissMove: (pokemon, trainerId) =>
    `${pokemon} ${trainerId ? "" : "ennemi "}\nrate son attaque !`,

  wildPokemonEscaped: (pokemon) =>
    `Mince! Le ${pokemon}\nsauvage s'est libéré !`,

  wildPokemonAppears: (pokemon) => `Un ${pokemon} sauvage \napparait !`,

  trainerWantsToFight: (trainer) => `${trainer} veut se battre!`,

  trainerSentOutPokemon: (trainer, pokemon) => `${trainer} envoie ${pokemon} !`,

  returnPokemon: (pokemon) => `${pokemon} reviens !`,

  playerSentOutPokemon: (pokemon) => `${pokemon} ! À toi !`,

  whatShouldPokemonDo: (pokemon) => `Que doit faire\n${pokemon} ?`,

  playerLoseBattle: (player) => `${player} n'a plus \nde pokémon en forme.`,

  wantsToChooseOtherPokemon: () => `Choisir quel pokémon ?`,

  trainerDefeated: (player, trainer, pokeDollar) =>
    `${trainer} a été vaincu, ${player} gagne ${pokeDollar} P$`,

  pokemonCaptured: (pokemon) => `${pokemon} est capturé !`,

  pokemonAddedToParty: (pokemon) => `${pokemon} rejoint votre équipe !`,

  pokemonSentToPc: (pokemon) => `${pokemon} a été envoyé au PC.`,

  playerUseBall: (player, item) => `${player} lance une \n${item}!`,
};
