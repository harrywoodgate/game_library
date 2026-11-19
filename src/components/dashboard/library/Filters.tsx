import useLibraryContext from "../../hooks/useLibraryContext";

export default function Filters() {
  const { setFormActive } = useLibraryContext();

  return (
    <div className="flex justify-end">
      <button
        className="cursor-pointer font-semibold"
        onClick={() => setFormActive(true)}
      >
        Add
      </button>
    </div>
  );
}
