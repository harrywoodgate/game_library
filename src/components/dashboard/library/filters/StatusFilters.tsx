import { useState } from "react";
import RectangleFilter from "./RectangleFilter";

export default function StatusFilters() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div className="flex gap-x-2">
      <RectangleFilter
        filterName="playing"
        selected={selected}
        setSelected={setSelected}
      />
      <RectangleFilter
        filterName="played"
        selected={selected}
        setSelected={setSelected}
      />
      <RectangleFilter
        filterName="completed"
        selected={selected}
        setSelected={setSelected}
      />
      <RectangleFilter
        filterName="wishlist"
        selected={selected}
        setSelected={setSelected}
      />
      <RectangleFilter
        filterName="all time favourite"
        selected={selected}
        setSelected={setSelected}
      />
    </div>
  );
}
