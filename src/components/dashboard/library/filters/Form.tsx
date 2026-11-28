import useEditForm from "../../../../hooks/useEditForm";
import useLibraryContext from "../../../../hooks/useLibraryContext";

export default function Form({
  active,
  setActive,
}: {
  active: boolean;
  setActive: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { game, formDispatch } = useEditForm();
  const { addGame } = useLibraryContext();
  const currentYear = new Date().getFullYear();
  return (
    <div
      className={
        active ? "fixed inset-0 flex justify-center items-center" : "hidden"
      }
    >
      <form
        className="border-1 bg-white border-black rounded-md p-4 flex flex-col gap-y-4"
        onSubmit={(e) => {
          addGame(e, game);
          setActive(false);
          formDispatch({ field: "reset" });
        }}
      >
        <div className="flex justify-between">
          <h1 className="text-lg font-semibold">Add new game</h1>
          <button
            onClick={(e) => {
              e.preventDefault();
              setActive(false);
            }}
            className="font-semibold flex items-center cursor-pointer"
          >
            X
          </button>
        </div>
        <div className="flex flex-col">
          <label htmlFor="title" className="font-semibold">
            Title
          </label>
          <input
            value={game.title ? game.title : ""}
            type="text"
            id="title"
            className="border-1 border-black rounded-md"
            onChange={(e) =>
              formDispatch({ field: "title", value: e.target.value })
            }
          />
        </div>
        <div className="flex gap-x-2">
          <button
            className="cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              formDispatch({ field: "status", value: "playing" });
            }}
          >
            Currently playing
          </button>
          <button
            className="cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              formDispatch({ field: "status", value: "played" });
            }}
          >
            Played
          </button>
          <button
            className="cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              formDispatch({ field: "status", value: "completed" });
            }}
          >
            Completed
          </button>
          <button
            className="cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              formDispatch({ field: "status", value: "wishlist" });
            }}
          >
            Wishlist
          </button>
        </div>
        <div>
          <label htmlFor="platform" className="font-semibold">
            Platform
          </label>
          <div className="flex gap-x-2">
            <button
              className="cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                formDispatch({ field: "platform", value: "pc" });
              }}
            >
              PC
            </button>
            <button
              className="cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                formDispatch({ field: "platform", value: "xbox" });
              }}
            >
              Xbox
            </button>
            <button
              className="cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                formDispatch({ field: "platform", value: "playstation" });
              }}
            >
              Playstation
            </button>
            <button
              className="cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                formDispatch({ field: "platform", value: "switch" });
              }}
            >
              Switch
            </button>
          </div>
        </div>
        <div>
          <label htmlFor="played" className="font-semibold">
            Played
          </label>
          <div className="flex gap-x-2">
            <button
              className="cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                formDispatch({
                  field: "played_day",
                  value: new Date().getDate(),
                });
                formDispatch({
                  field: "played_month",
                  value: new Date().getMonth() + 1,
                });
                formDispatch({
                  field: "played_year",
                  value: currentYear,
                });
              }}
            >
              Now
            </button>
            <button
              className="cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                formDispatch({
                  field: "played_day",
                  value: null,
                });
                formDispatch({
                  field: "played_month",
                  value: new Date().getMonth() + 1,
                });
                formDispatch({
                  field: "played_year",
                  value: currentYear,
                });
              }}
            >
              This month
            </button>
            <button
              className="cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                formDispatch({
                  field: "played_day",
                  value: null,
                });
                formDispatch({
                  field: "played_month",
                  value: null,
                });
                formDispatch({
                  field: "played_year",
                  value: currentYear,
                });
              }}
            >
              This year
            </button>
            <select
              id="month"
              value={game.played_month ? game.played_month : ""}
              onChange={(e) => {
                formDispatch({
                  field: "played_day",
                  value: null,
                });
                formDispatch({
                  field: "played_month",
                  value: e.target.value === "" ? null : Number(e.target.value),
                });
              }}
            >
              <option value="">Select month</option>
              <option value={12}>December</option>
              <option value={11}>November</option>
              <option value={10}>October</option>
              <option value={9}>September</option>
              <option value={8}>August</option>
              <option value={7}>July</option>
              <option value={6}>June</option>
              <option value={5}>May</option>
              <option value={4}>April</option>
              <option value={3}>March</option>
              <option value={2}>February</option>
              <option value={1}>January</option>
            </select>
            <select
              id="year"
              value={game.played_year ? game.played_year : ""}
              onChange={(e) => {
                formDispatch({
                  field: "played_day",
                  value: null,
                });
                formDispatch({
                  field: "played_year",
                  value: e.target.value === "" ? null : Number(e.target.value),
                });
              }}
            >
              <option value="">Select year</option>
              <option value={currentYear}>{currentYear}</option>
              <option value={currentYear - 1}>{currentYear - 1}</option>
              <option value={currentYear - 2}>{currentYear - 2}</option>
            </select>
          </div>
        </div>
        <div className="flex flex-col">
          <label htmlFor="comments" className="font-semibold">
            Comments
          </label>
          <textarea
            value={game.comments ? game.comments : ""}
            id="comments"
            className="border-1 border-black rounded-md"
            onChange={(e) =>
              formDispatch({ field: "comments", value: e.target.value })
            }
          ></textarea>
        </div>
        <div className="flex flex-col">
          <legend className="font-semibold">Rating</legend>
          <div className="flex gap-x-2">
            <div className="flex gap-x-1">
              <input
                checked={game.rating === 1}
                type="radio"
                name="rating"
                id="1"
                onChange={() => formDispatch({ field: "rating", value: 1 })}
              />
              <label htmlFor="1">1</label>
            </div>
            <div className="flex gap-x-1">
              <input
                checked={game.rating === 2}
                type="radio"
                name="rating"
                id="2"
                onChange={() => formDispatch({ field: "rating", value: 2 })}
              />
              <label htmlFor="2">2</label>
            </div>
            <div className="flex gap-x-1">
              <input
                checked={game.rating === 3}
                type="radio"
                name="rating"
                id="3"
                onChange={() => formDispatch({ field: "rating", value: 3 })}
              />
              <label htmlFor="3">3</label>
            </div>
            <div className="flex gap-x-1">
              <input
                checked={game.rating === 4}
                type="radio"
                name="rating"
                id="4"
                onChange={() => formDispatch({ field: "rating", value: 4 })}
              />
              <label htmlFor="4">4</label>
            </div>
            <div className="flex gap-x-1">
              <input
                checked={game.rating === 5}
                type="radio"
                name="rating"
                id="5"
                onChange={() => formDispatch({ field: "rating", value: 5 })}
              />
              <label htmlFor="5">5</label>
            </div>
            <div className="flex gap-x-1">
              <input
                type="radio"
                name="rating"
                id="none"
                onChange={() => formDispatch({ field: "rating", value: null })}
              />
              <label htmlFor="none">No rating</label>
            </div>
          </div>
        </div>
        <div className="flex gap-x-2">
          <input
            checked={game.favourite === true}
            type="checkbox"
            id="favourite"
            onChange={(e) =>
              formDispatch({ field: "favourite", value: e.target.checked })
            }
          />
          <label htmlFor="favourite">All time favourite</label>
        </div>
        <div className="flex justify-end">
          <button className="font-semibold cursor-pointer">Add</button>
        </div>
      </form>
    </div>
  );
}
