import type { game } from "../../types/game";

export default function thisYear(
  filteredHistory: Set<game>,
  gameHistory: game[],
) {
  const currentYear = new Date().getFullYear();
  gameHistory.map((game) => {
    if (game.played_year === currentYear && !filteredHistory.has(game)) {
      filteredHistory.add(game);
    }
  });

  return filteredHistory;
}