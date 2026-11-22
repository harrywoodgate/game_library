export default function GameDropDown({
  active,
  comments,
  rating,
  datePlayed
}: {
  active: boolean;
  comments: string | null;
  rating: number | null;
  datePlayed: string
}) {
  return (
    <div
      className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
    >
      <div className="overflow-hidden">
        <div className="flex gap-x-4 mt-2">
            <div>
              <label htmlFor="comments" className="font-semibold">
                Comments
              </label>
              <p className="text-sm">{comments}</p>
            </div>
            <div>
              <label htmlFor="rating" className="font-semibold">
                Rating
              </label>
              <p className="text-sm">{rating}</p>
            </div>
            <div>
              <label htmlFor="date_played" className="font-semibold">Date Played</label>
              <p className="text-sm">{datePlayed}</p>
            </div>
        </div>
      </div>
    </div>
  );
}
