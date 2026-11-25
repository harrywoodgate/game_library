import useLibraryContext from "../../../../hooks/useLibraryContext";
import { useState } from "react";

export default function TimeFilters() {
  const { setFilters } = useLibraryContext();
  const [selected, setSelected] = useState<string[]>([]);
  const selectedStyling = "bg-black text-white";
  const unselectedStyling = "bg-white text-black";
  return (
    <>
      <button
        className={`border-1 border-black p-3 rounded-3xl flex items-center gap-x-1 ${selected.length === 0 ? selectedStyling : unselectedStyling}`}
        onClick={() => {
          setFilters([]);
          setSelected([]);
        }}
      >
        <span className="font-semibold">All</span>
      </button>
      <button
        className={`border-1 border-black p-3 rounded-3xl flex items-center gap-x-1 ${selected.includes("this week") ? selectedStyling : unselectedStyling}`}
        onClick={() => {
          setFilters((prev) => [...prev, "this week"]);
          setSelected((prev) => [...prev, "this week"]);
        }}
      >
        <span className="font-semibold">This Week</span>
        <span
          className={`text-xs cursor-pointer ${selected.includes("this week") ? "block" : "hidden"}`}
          onClick={(e) => {
            e.stopPropagation();
            setFilters((prev) =>
              prev.filter((filter) => filter !== "this week"),
            );
            setSelected((prev) =>
              prev.filter((filter) => filter !== "this week"),
            );
          }}
        >
          X
        </span>
      </button>
      <button
        className={`border-1 border-black p-3 rounded-3xl flex items-center gap-x-1 ${selected.includes("this month") ? selectedStyling : unselectedStyling}`}
        onClick={() => {
          setFilters((prev) => [...prev, "this month"]);
          setSelected((prev) => [...prev, "this month"]);
        }}
      >
        <span className="font-semibold">This Month</span>
        <span
          className={`text-xs cursor-pointer ${selected.includes("this month") ? "block" : "hidden"}`}
          onClick={(e) => {
            e.stopPropagation();
            setFilters((prev) =>
              prev.filter((filter) => filter !== "this month"),
            );
            setSelected((prev) =>
              prev.filter((filter) => filter !== "this month"),
            );
          }}
        >
          X
        </span>
      </button>
      <button
        className={`border-1 border-black p-3 rounded-3xl flex items-center gap-x-1 ${selected.includes("this year") ? selectedStyling : unselectedStyling}`}
        onClick={() => {
          setFilters((prev) => [...prev, "this year"]);
          setSelected((prev) => [...prev, "this year"]);
        }}
      >
        <span className="font-semibold">This Year</span>
        <span
          className={`text-xs cursor-pointer ${selected.includes("this year") ? "block" : "hidden"}`}
          onClick={(e) => {
            e.stopPropagation();
            setFilters((prev) =>
              prev.filter((filter) => filter !== "this year"),
            );
            setSelected((prev) =>
              prev.filter((filter) => filter !== "this year"),
            );
          }}
        >
          X
        </span>
      </button>
    </>
  );
}
