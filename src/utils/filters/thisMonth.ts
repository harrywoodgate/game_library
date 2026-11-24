import type { game } from "../../types/game";

export default function thisMonth(
  filteredHistory: Set<game>,
  gameHistory: game[],
) {
  const currentMonth = new Date().getMonth() + 1;
  gameHistory.map((game) => {
    if (game.played_month === currentMonth && !filteredHistory.has(game)) {
      filteredHistory.add(game);
    }
  });

  return filteredHistory;
}
