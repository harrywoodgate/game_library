import Filters from "./filters/Filters";
import GameList from "./game_ list/GameList";
import { LibraryContext } from "../../../contexts/libraryContext";
import useManageGames from "../../../hooks/useManageGames";
import { useState } from "react";
import filterGames from "../../../utils/filterGames";
import searchGames from "../../../utils/searchGames";

export default function Library() {
  const { gameHistory, addGame } = useManageGames();
  const [searchTerm, setSearchTerm] = useState<string | null>(null)
  const [filters, setFilters] = useState<string[]>([]);

  let filteredGames =filterGames(gameHistory, filters);
  if (searchTerm) {
    filteredGames = searchGames(filteredGames, searchTerm);
  }

  return (
    <main className="flex flex-col border-1 border-black w-full rounded-md p-4 gap-y-2">
      <LibraryContext value={{ filteredGames, addGame, setFilters, setSearchTerm }}>
        <Filters />
        <GameList />
      </LibraryContext>
    </main>
  );
}
