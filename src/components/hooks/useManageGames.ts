import type { game } from "../../types/game";
import uploadGame from "../../utils/uploadGame";
import { useState } from "react";

export default function useManageGames() {
  const [gameHistory, setGameHistory] = useState<game[]>([]);

  const addGame = async (e: React.SubmitEvent<HTMLFormElement>, game: game) => {
    e.preventDefault();
    const error = await uploadGame(game);
    if (error) {
      alert(`An error ${error} has occured please try again`);
      console.error(error);
      return;
    }
    setGameHistory((prev) => [...prev, game]);
  };

  return { gameHistory, addGame };
}
