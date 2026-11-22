import useLibraryContext from "../../../hooks/useLibraryContext";

export default function GameList() {
  const { gameHistory } = useLibraryContext();

  return (
    <div className="flex flex-col">
      {gameHistory.map((game) => {
        return (
          <div className="flex justify-between">
            <p className="text-lg font-semibold">{game.title}</p>
            <div className="flex gap-x-2">
                <p>{game.favourite ? "FAVOURITE" : ""}</p>
                <p>{game.status}</p>
                <p>{game.platform}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
