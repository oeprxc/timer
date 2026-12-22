import Timer from "./Timer.tsx";
import { type Timer as MyTimer } from "../App.tsx";
import "./Timers.css";
import { FaTrash } from "react-icons/fa";

type TimersProps = {
  timers: MyTimer[];
};

const Timers = ({ timers }: TimersProps) => {
  return (
    <>
      <div className="timersContainer">
        {timers.map((timer) => (
          <div className="timersCard" key={timer.id}>
            <FaTrash className="trashIcon" size={20} />
            <Timer name={timer.name} remaining={timer.remaining} />
          </div>
        ))}
      </div>
    </>
  );
};
export default Timers;
