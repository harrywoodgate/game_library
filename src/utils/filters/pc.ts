import type { game } from "../../types/game";

export default function pc(
  filteredHistory: Set<game>,
  gameHistory: game[],
) {
  gameHistory.map((game) => {
    if (game.platform === "pc" && !filteredHistory.has(game)) {
      filteredHistory.add(game);
    }
  });

  return filteredHistory;
}
