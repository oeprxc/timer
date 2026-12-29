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
  endTime: number | null;
};

const App = () => {
  const [timers, setTimers] = useState<Timer[]>(() => {
    const savedTimer = localStorage.getItem("timers");
    return savedTimer ? (JSON.parse(savedTimer) as Timer[]) : [];
  });

  const [isRunning, setIsRunning] = useState(false);

  const onToggle = () => {
    const now = Date.now();

    setTimers((prevTimers) =>
      prevTimers.map((t) => {
        if (isRunning) {
          if (!t.endTime) return t;
          return {
            ...t,
            remaining: Math.max((t.endTime - now) / 1000, 0),
            endTime: null,
          };
        }
        return { ...t, endTime: now + t.remaining * 1000 };
      }),
    );
    setIsRunning((prev) => !prev);
  };

  const handleAddTimer = (name: string, duration: number) => {
    const newTimer: Timer = {
      id: crypto.randomUUID(),
      name: name,
      duration: duration,
      remaining: duration,
      endTime: isRunning ? Date.now() + duration * 1000 : null,
    };
    setTimers((prevTimers) => [...prevTimers, newTimer]);
  };

  const handleDeleteGoal = (id: string) => {
    const confirmDelete = window.confirm("Delete this timer?");
    if (!confirmDelete) return;
    setTimers((prevTimers) => prevTimers.filter((timer) => timer.id !== id));
  };

  const handleResetTimer = (id: string) => {
    setTimers((prevTimers) =>
      prevTimers.map((timer) =>
        timer.id === id
          ? {
              ...timer,
              remaining: timer.duration,
              endTime: isRunning ? Date.now() + timer.duration * 1000 : null,
            }
          : timer,
      ),
    );
  };

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      const now = Date.now();

      setTimers((prevTimers) =>
        prevTimers.map((t) =>
          !t.endTime
            ? t
            : { ...t, remaining: Math.max((t.endTime - now) / 1000, 0) },
        ),
      );
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    localStorage.setItem("timers", JSON.stringify(timers));
  }, [timers]);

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

          <Timers
            timers={timers}
            onDeleteTimer={handleDeleteGoal}
            onResetTimer={handleResetTimer}
          />
        </div>
      </div>
    </>
  );
};
export default App;
