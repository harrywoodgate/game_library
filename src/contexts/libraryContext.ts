import { createContext } from "react";
import type { game } from "../types/game";

type libraryContext = {
  setFormActive: React.Dispatch<React.SetStateAction<boolean>>;
  gameHistory: game[];
};

export const LibraryContext = createContext<libraryContext | null>(null);
