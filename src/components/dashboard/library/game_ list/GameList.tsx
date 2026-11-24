import useLibraryContext from "../../../../hooks/useLibraryContext";
import GameDropDown from "./GameDropDown";
import { useState } from "react";

export default function GameList() {
  const { filteredGames } = useLibraryContext();
  const [dropDownActive, setDropDownActive] = useState(false);

  return (
    <div className="flex flex-col gap-y-2 min-h-svh">
      {filteredGames.map((game) => {
        return (
          <div className="border-1 border-black p-3 rounded-md" key={game.id}>
            <div className="flex justify-between">
              <p className="text-lg font-semibold">{game.title}</p>
              <div className="flex gap-x-2 items-center">
                <p>{game.favourite ? "FAVOURITE" : ""}</p>
                <p>{game.status}</p>
                <p>{game.platform}</p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className={`w-[22px] cursor-pointer transition-[rotate] duration-300 ${dropDownActive ? "-rotate-90" : "rotate-0"}`}
                  onClick={() => setDropDownActive(!dropDownActive)}
                >
                  <path d="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" />
                </svg>
              </div>
            </div>
            <GameDropDown
              active={dropDownActive}
              comments={game.comments}
              rating={game.rating}
              datePlayed={`${game.played_day ? `${game.played_day}/` : ""}${game.played_month ? `${game.played_month}/` : ""}${game.played_year ? `${game.played_year}` : ""}`}
            />
          </div>
        );
      })}
    </div>
  );
}
