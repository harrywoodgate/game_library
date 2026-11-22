import Library from "./library/Library";
import Header from "./header/Header";

export default function Dashboard() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col max-w-[1600px] min-h-svh w-full items-center px-10 gap-y-4 p-6">
        <Header />
        <Library />
      </div>
    </div>
  );
}
