import "./App.css";
import Header from "./Components/Header.tsx";
import AddTimer from "./Components/AddTimer.tsx";
import { useEffect, useState } from "react";
import Timers from "./Components/Timers.tsx";
import InfoBox from "./Components/InfoBox.tsx";

export type Timer = {
  id: string;
  name: string;
  duration: number;
  remaining: number;
};

const App = () => {
  const [timers, setTimers] = useState<Timer[]>(() => {
    const savedTimer = localStorage.getItem("timers");
    return savedTimer ? (JSON.parse(savedTimer) as Timer[]) : [];
  });

  const [isRunning, setIsRunning] = useState(false);

  const onToggle = () => {
    setIsRunning((prev) => !prev);
  };

  const handleAddTimer = (name: string, duration: number) => {
    const newTimer: Timer = {
      id: crypto.randomUUID(),
      name: name,
      duration: duration,
      remaining: duration,
    };
    setTimers((prevTimers) => [...prevTimers, newTimer]);
  };

  const handleDeleteGoal = (id: string) => {
    const confirmDelete = window.confirm("Delete this timer?");
    if (!confirmDelete) return;
    setTimers((prevTimers) => prevTimers.filter((timer) => timer.id !== id));
  };

  useEffect(() => {
    if (!isRunning) return;

    let lastTick = Date.now();

    const timer = setInterval(() => {
      const now = Date.now();
      const elapsedSeconds = (now - lastTick) / 1000;
      lastTick = now;

      setTimers((prevTimers) =>
        prevTimers.map((t) => ({
          ...t,
          remaining: Math.max(t.remaining - elapsedSeconds, 0),
        })),
      );
    }, 1000);

    useEffect(() => {
      localStorage.setItem("timers", JSON.stringify(timers));
    }, [timers]);

    return () => clearInterval(timer);
  }, [isRunning]);

  let warningBox;

  if (timers.length >= 4) {
    warningBox = (
      <InfoBox mode="warning">
        Timers list is getting big! Try finishing a few.
      </InfoBox>
    );
  }

  return (
    <>
      <Header isRunning={isRunning} onToggle={onToggle}>
        ReactTimer
      </Header>

      <div className="container">
        <div className="appMain">
          <AddTimer onAdd={handleAddTimer} />
          {timers.length === 0 && <p>No Timers set yet! Add one</p>}

          {warningBox}

          <Timers timers={timers} onDeleteTimer={handleDeleteGoal} />
        </div>
      </div>
    </>
  );
};
export default App;
