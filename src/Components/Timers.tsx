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
          <div
            className={timer.remaining === 0 ? "green" : "timersCard"}
            key={timer.id}
          >
            {timer.remaining === 0 && (
              <FaTrash
                onClick={() => onDeleteTimer(timer.id)}
                className="trashIcon"
              />
            )}
            <Timer name={timer.name} remaining={timer.remaining} />
          </div>
        ))}
      </div>
    </>
  );
};
export default Timers;
