import type { game } from "../../types/game";

export default function playstation(
  filteredHistory: Set<game>,
  gameHistory: game[],
) {
  gameHistory.map((game) => {
    if (game.platform === "playstation" && !filteredHistory.has(game)) {
      filteredHistory.add(game);
    }
  });

  return filteredHistory;
}
