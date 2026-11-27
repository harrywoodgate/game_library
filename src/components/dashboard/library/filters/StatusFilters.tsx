import { useState } from "react";
import useLibraryContext from "../../../../hooks/useLibraryContext";

export default function StatusFilters() {
  const { setFilters } = useLibraryContext();
  const [selected, setSelected] = useState<string[]>([]);
  const selectedStyling = "bg-black text-white";
  const unselectedStyling = "bg-white text-black";

  return (
    <div className="flex gap-x-2">
      <button
        className={`border-1 border-black py-3 px-4 rounded-md flex items-center gap-x-2 ${selected.includes("playing") ? selectedStyling : unselectedStyling}`}
        onClick={() => {
          setFilters((prev) => [...prev, "playing"]);
          setSelected((prev) => [...prev, "playing"]);
        }}
      >
        <span className="font-semibold">Playing</span>
        <span
          className={`text-xs cursor-pointer ${selected.includes("playing") ? "block" : "hidden"}`}
          onClick={(e) => {
            e.stopPropagation();
            setFilters((prev) => prev.filter((filter) => filter !== "playing"));
            setSelected((prev) => prev.filter((filter) => filter !== "playing"));
          }}
        >
          X
        </span>
      </button>
    </div>
  );
}
