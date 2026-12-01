import type { game } from "../types/game";

export default function searchGames(games: game[], searchTerm: string) {
  const filteredGames = games.filter((game) =>
    game.title?.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  return filteredGames
}
