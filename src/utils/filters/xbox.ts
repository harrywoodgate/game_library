import type { game } from "../../types/game";

export default function xbox(
  filteredHistory: Set<game>,
  gameHistory: game[],
) {
  gameHistory.map((game) => {
    if (game.platform === "xbox" && !filteredHistory.has(game)) {
      filteredHistory.add(game);
    }
  });

  return filteredHistory;
}
