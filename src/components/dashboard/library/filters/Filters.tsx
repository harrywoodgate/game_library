import Form from "./Form";
import { useState } from "react";
import useLibraryContext from "../../../../hooks/useLibraryContext";

export default function Filters() {
  const [formActive, setFormActive] = useState(false);
  const { setFilters } = useLibraryContext();
  const [selected, setSelected] = useState<string[]>([]);
  const selectedStyling = "bg-black text-white";
  const unselectedStyling = "bg-white text-black";

  return (
    <div className="flex justify-between p-1 mb-2">
      <div className="flex gap-x-2">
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
              e.stopPropagation()
              setFilters((prev) => prev.filter((filter) => filter !== "this week"));;
              setSelected((prev) => prev.filter((filter) => filter !== "this week"));;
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
              e.stopPropagation()
              setFilters((prev) => prev.filter((filter) => filter !== "this month"));;
              setSelected((prev) => prev.filter((filter) => filter !== "this month"));;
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
              e.stopPropagation()
              setFilters((prev) => prev.filter((filter) => filter !== "this year"));;
              setSelected((prev) => prev.filter((filter) => filter !== "this year"));;
            }}
          >
            X
          </span>
        </button>
        <button className="border-1 border-black p-3 rounded-3xl">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-[20px]"
          >
            <path d="M14,12V19.88C14.04,20.18 13.94,20.5 13.71,20.71C13.32,21.1 12.69,21.1 12.3,20.71L10.29,18.7C10.06,18.47 9.96,18.16 10,17.87V12H9.97L4.21,4.62C3.87,4.19 3.95,3.56 4.38,3.22C4.57,3.08 4.78,3 5,3V3H19V3C19.22,3 19.43,3.08 19.62,3.22C20.05,3.56 20.13,4.19 19.79,4.62L14.03,12H14Z" />
          </svg>
        </button>
      </div>
      <button
        className="cursor-pointer font-semibold"
        onClick={() => setFormActive(true)}
      >
        Add
      </button>
      <Form active={formActive} setActive={setFormActive} />
    </div>
  );
}
