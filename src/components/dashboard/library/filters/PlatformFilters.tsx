import { useState } from "react";
import useLibraryContext from "../../../../hooks/useLibraryContext";

export default function PlatformFilters() {
  const { setFilters } = useLibraryContext();
  const [selected, setSelected] = useState<string[]>([]);
  const selectedStyling = "bg-black text-white";
  const unselectedStyling = "bg-white text-black";
  return (
    <div className="flex">
      <button
        className={`border-1 border-black py-3 px-4 rounded-md flex items-center gap-x-2 ${selected.includes("PC") ? selectedStyling : unselectedStyling}`}
        onClick={() => {
          setFilters((prev) => [...prev, "PC"]);
          setSelected((prev) => [...prev, "PC"]);
        }}
      >
        <span className="font-semibold">PC</span>
        <span
          className={`text-xs cursor-pointer ${selected.includes("PC") ? "block" : "hidden"}`}
          onClick={(e) => {
            e.stopPropagation();
            setFilters((prev) =>
              prev.filter((filter) => filter !== "PC"),
            );
            setSelected((prev) =>
              prev.filter((filter) => filter !== "PC"),
            );
          }}
        >
          X
        </span>
      </button>
    </div>
  );
}
