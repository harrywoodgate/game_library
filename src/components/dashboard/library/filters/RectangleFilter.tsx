import type { ReactElement } from "react";
import useLibraryContext from "../../../../hooks/useLibraryContext";

export default function RectangleFilter({
  selected,
  setSelected,
  filterName,
  image,
}: {
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  filterName: string;
  image?: ReactElement;
}) {
  const { setFilters } = useLibraryContext();
  const selectedStyling = "bg-black text-white";
  const unselectedStyling = "bg-white text-black";
  const capitalisedFirstLetter = filterName.charAt(0).toUpperCase() + filterName.slice(1);
  console.log(capitalisedFirstLetter)

  return (
    <>
      <button
        className={`border-1 border-black py-3 px-4 rounded-md flex items-center gap-x-2 ${selected.includes(filterName) ? selectedStyling : unselectedStyling}`}
        onClick={() => {
          setFilters((prev) => [...prev, filterName]);
          setSelected((prev) => [...prev, filterName]);
        }}
      >
        {image && image}
        <span className="font-semibold">{capitalisedFirstLetter}</span>
        <span
          className={`text-xs cursor-pointer ${selected.includes(filterName) ? "block" : "hidden"}`}
          onClick={(e) => {
            e.stopPropagation();
            setFilters((prev) =>
              prev.filter((filter) => filter !== filterName),
            );
            setSelected((prev) =>
              prev.filter((filter) => filter !== filterName),
            );
          }}
        >
          X
        </span>
      </button>
    </>
  );
}
