import { generatePokemon } from "../../logic/gameplay/encounters/generatePokemon.gameplay.js";
import { OP_CONFIG_DATABASE } from "../../shareds/character/op/op.database.js";
import { POKEDEX_DATABASE } from "../../shareds/pokedex/pokedex.database.js";
import { SPECIES_DATABASE } from "../../shareds/pokemon/species/species.database.js";
import {
  getSpawnAroundPlayer,
  spawnOP,
} from "../../shareds/utils/character/op/spawnOverworldPokemon.utils.js";
import { randomBetween } from "../../shareds/utils/math/math.utils.js";

export class EncounterManager {
  tryDoWildEncounter(game, tile, timeManager) {
    const map = game.mapManager.currentMap;
    const tileType = map.encounter[tile.terrain];
    const encounterList = this.getEncountersForTime(tileType, timeManager);

    return this.rollEncounter(encounterList, game);
  }

  getEncountersForTime(tile, timeManager) {
    if (timeManager.isNight()) return tile.night ?? tile.day;

    return tile.day;
  }

  choosePokemonToEncounter(encounterList, game, player, map) {
    const randomN = Math.floor(Math.random() * 256);
    const slot = encounterList.find((slot) => randomN <= slot.chance);
    const chosenPokemon = slot.pokemon;
    if (!chosenPokemon) return;

    const position = getSpawnAroundPlayer(game, player);
    if (!position) return;

    const config = OP_CONFIG_DATABASE[chosenPokemon.id];
    return spawnOP(position, config, chosenPokemon, map);
  }

  rollEncounter(encounterList, game) {
    const map = game.mapManager.currentMap;
    const player = game.player;

    if (Math.random() * 256 >= map.encounterRate) return;

    this.choosePokemonToEncounter(encounterList, game, player, map);
  }

  startWildBattle(game, targetOP, tile) {
    // dev only

    const pokemonTest = {
      id: SPECIES_DATABASE.clefable.id, // POKEDEX_DATABASE[Math.floor(Math.random() * 155)].id
      level: Math.floor(randomBetween(20, 50)),
    };

    console.log("pokemonTest : ", pokemonTest);
    game.player.party.slots = [];
    game.player.party.initSlots();
    game.player.party.addPokemonToFirstEmptySlot(
      generatePokemon(pokemonTest, game.mapManager.currentMap.name)
    );

    //

    const wildPokemon = {
      id: POKEDEX_DATABASE[Math.floor(Math.random() * 155)].id,
      level: Math.floor(randomBetween(20, 50)),
    };

    const BATTLE_TYPES = {
      WILD: "WILD",
      TRAINER: "TRAINER",
    };

    game.createBattle(
      generatePokemon(wildPokemon, game.mapManager.currentMap.name),
      tile,
      BATTLE_TYPES.WILD
    );
  }
}
