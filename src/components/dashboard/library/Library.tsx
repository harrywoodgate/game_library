import Filters from "./Filters";
import GameList from "./GameList";

export default function Library() {
  return (
    <div className="flex flex-col border-1 border-black w-full rounded-md p-4 gap-y-2">
      <Filters />
      <GameList />
    </div>
  );
}
