export default function Form({
  active,
  setActive,
}: {
  active: boolean;
  setActive: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const currentYear = new Date().getFullYear();

  return (
    <div
      className={
        active ? "fixed inset-0 flex justify-center items-center" : "hidden"
      }
    >
      <form className="border-1 bg-white border-black rounded-md p-4 flex flex-col gap-y-4">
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
            type="text"
            id="title"
            className="border-1 border-black rounded-md"
          />
        </div>
        <div className="flex gap-x-2">
          <button className="cursor-pointer">Currently playing</button>
          <button className="cursor-pointer">Played</button>
          <button className="cursor-pointer">Completed</button>
          <button className="cursor-pointer">Wishlist</button>
        </div>
        <div>
          <label htmlFor="platform" className="font-semibold">
            Platform
          </label>
          <div className="flex gap-x-2">
            <button className="cursor-pointer">PC</button>
            <button className="cursor-pointer">Xbox</button>
            <button className="cursor-pointer">Playstation</button>
            <button className="cursor-pointer">Switch</button>
          </div>
        </div>
        <div>
          <label htmlFor="played" className="font-semibold">
            Played
          </label>
          <div className="flex gap-x-2">
            <button className="cursor-pointer">Now</button>
            <button className="cursor-pointer">This month</button>
            <button className="cursor-pointer">This year</button>
            <select id="month">
              <option value="">Select month</option>
              <option value="december">December</option>
              <option value="november">November</option>
              <option value="october">October</option>
              <option value="september">September</option>
              <option value="august">August</option>
              <option value="july">July</option>
              <option value="june">June</option>
              <option value="may">May</option>
              <option value="april">April</option>
              <option value="march">March</option>
              <option value="february">February</option>
              <option value="january">January</option>
            </select>
            <select id="year">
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
            id="comments"
            className="border-1 border-black rounded-md"
          ></textarea>
        </div>
        <div className="flex flex-col">
          <legend>Rating</legend>
          <div className="flex gap-x-2">
            <div className="flex gap-x-1">
              <input type="radio" name="rating" id="1" value="1" />
              <label htmlFor="1">1</label>
            </div>
            <div className="flex gap-x-1">
              <input type="radio" name="rating" id="2" value="2" />
              <label htmlFor="2">2</label>
            </div>
            <div className="flex gap-x-1">
              <input type="radio" name="rating" id="3" value="3" />
              <label htmlFor="3">3</label>
            </div>
            <div className="flex gap-x-1">
              <input type="radio" name="rating" id="4" value="4" />
              <label htmlFor="4">4</label>
            </div>
            <div className="flex gap-x-1">
              <input type="radio" name="rating" id="5" value="5" />
              <label htmlFor="5">5</label>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button className="font-semibold cursor-pointer">Add</button>
        </div>
      </form>
    </div>
  );
}
