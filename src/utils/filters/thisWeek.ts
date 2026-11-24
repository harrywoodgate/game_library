import type { game } from "../../types/game";

export default function thisMonth(
  filteredHistory: Set<game>,
  gameHistory: game[],
) {
  const currentMonth = new Date().getMonth() + 1;
  let weekStart: Date | number = new Date();
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  weekStart = weekStart.getDate() + 1
  const todaysDate = new Date().getDate();
  gameHistory.map((game) => {
    if (!game.played_day || !game.played_month) {
      return;
    }
    if (
      game.played_day > weekStart &&
      game.played_day <= todaysDate &&
      game.played_month === currentMonth &&
      !filteredHistory.has(game)
    ) {
      filteredHistory.add(game);
    }
  });

  return filteredHistory;
}
