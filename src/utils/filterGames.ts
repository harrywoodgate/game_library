import type { game } from "../types/game";
import thisMonth from "./filters/thisMonth";

export default function filterGames(gameHistory: game[], filters: string[]) {
  let filteredHistory: Set<game> = new Set();

  if (filters.length === 0) {
    return gameHistory;
  }

  filters.map((filter) => {
    switch (filter) {
      case "this month": {
        filteredHistory = thisMonth(filteredHistory, gameHistory);
        break;
      }
    }
  });

  const filteredHistoryArray = Array.from(filteredHistory);
  return filteredHistoryArray;
}
