import Timer from "./Timer.tsx";
import { type Timer as MyTimer } from "../App.tsx";
import "./Timers.css";

type TimersProps = {
  timers: MyTimer[];
};

const Timers = ({ timers }: TimersProps) => {
  return (
    <>
      <div className="timersContainer">
        {timers.map((timer) => (
          <div className="timersCard" key={timer.id}>
            <Timer name={timer.name} remaining={timer.remaining} />
          </div>
        ))}
      </div>
    </>
  );
};
export default Timers;
