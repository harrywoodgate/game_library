import { useState } from "react";
import RectangleFilter from "./RectangleFilter";

export default function StatusFilters() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div className="flex gap-x-2">
      <RectangleFilter
        filterName="Playing"
        selected={selected}
        setSelected={setSelected}
      />
      <RectangleFilter
        filterName="Played"
        selected={selected}
        setSelected={setSelected}
      />
      <RectangleFilter
        filterName="Completed"
        selected={selected}
        setSelected={setSelected}
      />
      <RectangleFilter
        filterName="Wishlist"
        selected={selected}
        setSelected={setSelected}
      />
      <RectangleFilter
        filterName="All time favourite"
        selected={selected}
        setSelected={setSelected}
      />
    </div>
  );
}
