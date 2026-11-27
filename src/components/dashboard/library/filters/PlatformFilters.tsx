import { useState } from "react";
import playstationLogo from "../../../../img/playstation_logo.svg";
import xboxLogo from "../../../../img/xbox_logo.svg";
import switchLogo from "../../../../img/switch_logo.svg";
import RectangleFilter from "./RectangleFilter";

export default function PlatformFilters() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div className="flex gap-x-2">
      <RectangleFilter
        image={
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className={`w-[20px] ${selected.includes("PC") ? "fill-white" : "fill-black"}`}
          >
            <path d="M6,2C4.89,2 4,2.89 4,4V12C4,13.11 4.89,14 6,14H18C19.11,14 20,13.11 20,12V4C20,2.89 19.11,2 18,2H6M6,4H18V12H6V4M4,15C2.89,15 2,15.89 2,17V20C2,21.11 2.89,22 4,22H20C21.11,22 22,21.11 22,20V17C22,15.89 21.11,15 20,15H4M8,17H20V20H8V17M9,17.75V19.25H13V17.75H9M15,17.75V19.25H19V17.75H15Z" />
          </svg>
        }
        filterName="PC"
        selected={selected}
        setSelected={setSelected}
      />
      <RectangleFilter
        image={
          <img
            src={playstationLogo}
            alt="playstation_logo"
            className="w-[20px]"
          />
        }
        filterName="Playstation"
        selected={selected}
        setSelected={setSelected}
      />
      <RectangleFilter
        image={<img src={xboxLogo} alt="Xbox_logo" className="w-[20px]" />}
        filterName="Xbox"
        selected={selected}
        setSelected={setSelected}
      />
      <RectangleFilter
        image={<img src={switchLogo} alt="Switch_logo" className="w-[20px]" />}
        filterName="Switch"
        selected={selected}
        setSelected={setSelected}
      />
    </div>
  );
}
