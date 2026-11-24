import Filters from "./filters/Filters";
import GameList from "./game_ list/GameList";
import { LibraryContext } from "../../../contexts/libraryContext";
import useManageGames from "../../../hooks/useManageGames";
import { useState } from "react";
import filterGames from "../../../utils/filterGames";

export default function Library() {
  const { gameHistory, addGame } = useManageGames();
  const [filters, setFilters] = useState<string[]>([]);
  const filteredGames =filterGames(gameHistory, filters);

  return (
    <main className="flex flex-col border-1 border-black w-full rounded-md p-4 gap-y-2">
      <LibraryContext value={{ filteredGames, addGame, setFilters }}>
        <Filters />
        <GameList />
      </LibraryContext>
    </main>
  );
}
