import type { game } from "../../types/game";

export default function completed(
  filteredHistory: Set<game>,
  gameHistory: game[],
) {
  gameHistory.map((game) => {
    if (game.status === "completed" && !filteredHistory.has(game)) {
      filteredHistory.add(game);
    }
  });

  return filteredHistory;
}
