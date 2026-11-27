import type { game } from "../types/game";
import thisMonth from "./filters/thisMonth";
import thisWeek from "./filters/thisWeek";
import thisYear from "./filters/thisYear";
import pc from "./filters/pc";
import playstation from "./filters/playstation";
import xbox from "./filters/xbox";
import isSwitch from "./filters/switch";
import playing from "./filters/playing";
import played from "./filters/played";
import completed from "./filters/completed";
import wishlist from "./filters/wishlist";
import favourite from "./filters/favourite";

export default function filterGames(gameHistory: game[], filters: string[]) {
  let filteredHistory: Set<game> = new Set();

  if (filters.length === 0) {
    return gameHistory;
  }

  filters.map((filter) => {
    switch (filter) {
      case "this week": {
        filteredHistory = thisWeek(filteredHistory, gameHistory);
        break;
      }
      case "this month": {
        filteredHistory = thisMonth(filteredHistory, gameHistory);
        break;
      }
      case "this year": {
        filteredHistory = thisYear(filteredHistory, gameHistory);
        break;
      }
      case "PC": {
        filteredHistory = pc(filteredHistory, gameHistory);
        break;
      }
      case "Playstation": {
        filteredHistory = playstation(filteredHistory, gameHistory);
        break;
      }
      case "Xbox": {
        filteredHistory = xbox(filteredHistory, gameHistory);
        break;
      }
      case "Switch": {
        filteredHistory = isSwitch(filteredHistory, gameHistory);
        break;
      }
      case "Playing": {
        filteredHistory = playing(filteredHistory, gameHistory);
        break;
      }
      case "Played": {
        filteredHistory = played(filteredHistory, gameHistory);
        break;
      }
      case "Completed": {
        filteredHistory = completed(filteredHistory, gameHistory);
        break;
      }
      case "Wishlist": {
        filteredHistory = wishlist(filteredHistory, gameHistory);
        break;
      }
      case "All time favourite": {
        filteredHistory = favourite(filteredHistory, gameHistory);
        break;
      }
    }
  });

  const filteredHistoryArray = Array.from(filteredHistory);
  return filteredHistoryArray;
}
