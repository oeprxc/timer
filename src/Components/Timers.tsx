import Timer from "./Timer.tsx";
import { type Timer as MyTimer } from "../App.tsx";
import "./Timers.css";
import { FaTrash } from "react-icons/fa";

type TimersProps = {
  timers: MyTimer[];
  onDeleteTimer: (id: string) => void;
};

const Timers = ({ timers, onDeleteTimer }: TimersProps) => {
  return (
    <>
      <div className="timersContainer">
        {timers.map((timer) => (
          <div className="timersCard" key={timer.id}>
            <FaTrash
              className="trashIcon"
              size={20}
              onClick={() => onDeleteTimer(timer.id)}
            />
            <Timer name={timer.name} remaining={timer.remaining} />
          </div>
        ))}
      </div>
    </>
  );
};
export default Timers;
