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
      case "playstation": {
        filteredHistory = playstation(filteredHistory, gameHistory);
        break;
      }
      case "xbox": {
        filteredHistory = xbox(filteredHistory, gameHistory);
        break;
      }
      case "switch": {
        filteredHistory = isSwitch(filteredHistory, gameHistory);
        break;
      }
      case "playing": {
        filteredHistory = playing(filteredHistory, gameHistory);
        break;
      }
      case "played": {
        filteredHistory = played(filteredHistory, gameHistory);
        break;
      }
      case "completed": {
        filteredHistory = completed(filteredHistory, gameHistory);
        break;
      }
      case "wishlist": {
        filteredHistory = wishlist(filteredHistory, gameHistory);
        break;
      }
      case "all time favourite": {
        filteredHistory = favourite(filteredHistory, gameHistory);
        break;
      }
    }
  });

  const filteredHistoryArray = Array.from(filteredHistory);
  return filteredHistoryArray;
}
