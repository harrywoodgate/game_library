import useLibraryContext from "../../../../hooks/useLibraryContext";
import Game from "./Game";

export default function GameList() {
  const { filteredGames } = useLibraryContext();

  return (
    <div className="flex flex-col gap-y-2 min-h-svh">
      {filteredGames.map((game) => {
        return <Game game={game} key={game.id}/>;
      })}
    </div>
  );
}
