import { use } from "react";
import { LibraryContext } from "../../contexts/libraryContext";

export default function useLibraryContext() {
  const context = use(LibraryContext);

  if (!context) {
    throw new Error("Must be used inside LibraryContext.Provider");
  }

  return context;
}
