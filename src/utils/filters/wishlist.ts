import type { game } from "../../types/game";

export default function wishlist(
  filteredHistory: Set<game>,
  gameHistory: game[],
) {
  gameHistory.map((game) => {
    if (game.status === "wishlist" && !filteredHistory.has(game)) {
      filteredHistory.add(game);
    }
  });

  return filteredHistory;
}
