import { createContext } from "react";
import type { game } from "../types/game";

type libraryContext = {
  filteredGames: game[];
  addGame: (e: React.SubmitEvent<HTMLFormElement>, game: game) => Promise<void>;
  setFilters: React.Dispatch<React.SetStateAction<string[]>>;
};

export const LibraryContext = createContext<libraryContext | null>(null);
