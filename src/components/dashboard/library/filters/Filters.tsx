import Form from "./Form";
import { useState } from "react";

export default function Filters() {
  const [formActive, setFormActive] = useState(false);

  return (
    <div className="flex justify-end">
      <button
        className="cursor-pointer font-semibold"
        onClick={() => setFormActive(true)}
      >
        Add
      </button>
      <Form active={formActive} setActive={setFormActive}/>
    </div>
  );
}
