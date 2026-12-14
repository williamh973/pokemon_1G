export const TELEPORT_MOVE = {
  id: "teleport",
  name: "Téléport",
  type: ["PSYCHIC"],
  class: ["STATUT"],
  pp: 20,
  power: 0,
  precision: null,
  desc: "Permet de changer de place avec un autre Pokémon de l'équipe s'il y en a. Quand cette capacité est utilisée par un Pokémon sauvage, celui-ci fuit le combat.",

  effect: {
    type: "FLEE",
    selfTarget: true,
  },
};
