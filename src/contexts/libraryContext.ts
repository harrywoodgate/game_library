import { createContext } from "react";

type libraryContext = {
  formActive: boolean;
  setFormActive: React.Dispatch<React.SetStateAction<boolean>>;
};

export const LibraryContext = createContext<libraryContext | null>(null);
