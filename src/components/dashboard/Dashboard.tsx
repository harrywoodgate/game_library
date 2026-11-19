import Library from "./library/Library";
import { LibraryContext } from "../../contexts/libraryContext";
import { useState } from "react";
import Form from "./form/Form";
import useManageGames from "../hooks/useManageGames";

export default function Dashboard() {
  const [formActive, setFormActive] = useState(false);
  const { gameHistory, addGame } = useManageGames();

  return (
    <div className="flex justify-center">
      <div className="flex flex-col max-w-[1600px] min-h-svh w-full items-center px-10 gap-y-4 p-6">
        <h1 className="text-4xl">Game Library</h1>
        <LibraryContext value={{ setFormActive, gameHistory }}>
          <Library />
        </LibraryContext>
        <Form active={formActive} setActive={setFormActive} addGame={addGame} />
      </div>
    </div>
  );
}
