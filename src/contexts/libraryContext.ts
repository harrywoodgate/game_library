import { createContext } from "react";
import type { game } from "../types/game";

type libraryContext = {
  gameHistory: game[];
  addGame: (e: React.SubmitEvent<HTMLFormElement>, game: game) => Promise<void>;
};

export const LibraryContext = createContext<libraryContext | null>(null);
