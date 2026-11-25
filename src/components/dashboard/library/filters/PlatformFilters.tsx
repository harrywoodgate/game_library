import { useState } from "react";
import useLibraryContext from "../../../../hooks/useLibraryContext";
import playstationLogo from "../../../../img/playstation_logo.svg";
import xboxLogo from "../../../../img/xbox_logo.svg";
import switchLogo from "../../../../img/switch_logo.svg"

export default function PlatformFilters() {
  const { setFilters } = useLibraryContext();
  const [selected, setSelected] = useState<string[]>([]);
  const selectedStyling = "bg-black text-white";
  const unselectedStyling = "bg-white text-black";
  return (
    <div className="flex gap-x-2">
      <button
        className={`border-1 border-black py-3 px-4 rounded-md flex items-center gap-x-2 ${selected.includes("PC") ? selectedStyling : unselectedStyling}`}
        onClick={() => {
          setFilters((prev) => [...prev, "PC"]);
          setSelected((prev) => [...prev, "PC"]);
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className={`w-[20px] ${selected.includes("PC") ? "fill-white" : "fill-black"}`}
        >
          <path d="M6,2C4.89,2 4,2.89 4,4V12C4,13.11 4.89,14 6,14H18C19.11,14 20,13.11 20,12V4C20,2.89 19.11,2 18,2H6M6,4H18V12H6V4M4,15C2.89,15 2,15.89 2,17V20C2,21.11 2.89,22 4,22H20C21.11,22 22,21.11 22,20V17C22,15.89 21.11,15 20,15H4M8,17H20V20H8V17M9,17.75V19.25H13V17.75H9M15,17.75V19.25H19V17.75H15Z" />
        </svg>
        <span className="font-semibold">PC</span>
        <span
          className={`text-xs cursor-pointer ${selected.includes("PC") ? "block" : "hidden"}`}
          onClick={(e) => {
            e.stopPropagation();
            setFilters((prev) => prev.filter((filter) => filter !== "PC"));
            setSelected((prev) => prev.filter((filter) => filter !== "PC"));
          }}
        >
          X
        </span>
      </button>
      <button
        className={`border-1 border-black py-3 px-4 rounded-md flex items-center gap-x-2 ${selected.includes("Playstation") ? selectedStyling : unselectedStyling}`}
        onClick={() => {
          setFilters((prev) => [...prev, "Playstation"]);
          setSelected((prev) => [...prev, "Playstation"]);
        }}
      >
        <img
          src={playstationLogo}
          alt="playstation_logo"
          className="w-[20px]"
        />
        <span className="font-semibold">Playstation</span>
        <span
          className={`text-xs cursor-pointer ${selected.includes("Playstation") ? "block" : "hidden"}`}
          onClick={(e) => {
            e.stopPropagation();
            setFilters((prev) =>
              prev.filter((filter) => filter !== "Playstation"),
            );
            setSelected((prev) =>
              prev.filter((filter) => filter !== "Playstation"),
            );
          }}
        >
          X
        </span>
      </button>
      <button
        className={`border-1 border-black py-3 px-4 rounded-md flex items-center gap-x-2 ${selected.includes("Xbox") ? selectedStyling : unselectedStyling}`}
        onClick={() => {
          setFilters((prev) => [...prev, "Xbox"]);
          setSelected((prev) => [...prev, "Xbox"]);
        }}
      >
        <img src={xboxLogo} alt="Xbox_logo" className="w-[20px]" />
        <span className="font-semibold">Xbox</span>
        <span
          className={`text-xs cursor-pointer ${selected.includes("Xbox") ? "block" : "hidden"}`}
          onClick={(e) => {
            e.stopPropagation();
            setFilters((prev) => prev.filter((filter) => filter !== "Xbox"));
            setSelected((prev) => prev.filter((filter) => filter !== "Xbox"));
          }}
        >
          X
        </span>
      </button>
      <button
        className={`border-1 border-black py-3 px-4 rounded-md flex items-center gap-x-2 ${selected.includes("Switch") ? selectedStyling : unselectedStyling}`}
        onClick={() => {
          setFilters((prev) => [...prev, "Switch"]);
          setSelected((prev) => [...prev, "Switch"]);
        }}
      >
        <img src={switchLogo} alt="Switch_logo" className="w-[20px]" />
        <span className="font-semibold">Switch</span>
        <span
          className={`text-xs cursor-pointer ${selected.includes("Switch") ? "block" : "hidden"}`}
          onClick={(e) => {
            e.stopPropagation();
            setFilters((prev) => prev.filter((filter) => filter !== "Switch"));
            setSelected((prev) => prev.filter((filter) => filter !== "Switch"));
          }}
        >
          X
        </span>
      </button>
    </div>
  );
}
