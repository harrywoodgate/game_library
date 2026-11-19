import type { game } from "../../types/game";
import uploadGame from "../../utils/uploadGame";
import { useState, useEffect } from "react";
import { supabase } from "../../supabaseClient";

export default function useManageGames() {
  const [gameHistory, setGameHistory] = useState<game[]>([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const { data, error } = await supabase
        .from("games")
        .select("*");
      if (error || !data) {
        console.error(error);
        return;
      }
      if (!data) {
        return;
      }
      setGameHistory(data);
    };
    fetchHistory();
  }, []);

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
