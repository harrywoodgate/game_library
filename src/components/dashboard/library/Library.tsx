import Filters from "./filters/Filters";
import GameList from "./GameList";
import { LibraryContext } from "../../../contexts/libraryContext";
import useManageGames from "../../../hooks/useManageGames";

export default function Library() {
  const { gameHistory, addGame } = useManageGames();

  return (
    <main className="flex flex-col border-1 border-black w-full rounded-md p-4 gap-y-2">
      <LibraryContext value={{ gameHistory, addGame }}>
        <Filters />
        <GameList />
      </LibraryContext>
    </main>
  );
}
