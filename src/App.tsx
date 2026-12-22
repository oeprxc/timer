import Header from "./Components/Header.tsx";
import AddTimer from "./Components/AddTimer.tsx";
import { useEffect, useState } from "react";
import Timers from "./Components/Timers.tsx";

export type Timer = {
  id: string;
  name: string;
  duration: number;
  remaining: number;
};

const App = () => {
  const [timers, setTimers] = useState<Timer[]>([]);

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

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimers((prevTimers) =>
        prevTimers.map((t) => ({
          ...t,
          remaining: Math.max(t.remaining - 1, 0),
        })),
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    <>
      <Header isRunning={isRunning} onToggle={onToggle}>
        ReactTimer
      </Header>

      <div className="container">
        <div className="appMain">
          <AddTimer onAdd={handleAddTimer} />
          {timers.length === 0 && <p>No Timers set yet! Add one</p>}
          <Timers timers={timers} />
        </div>
      </div>
    </>
  );
};
export default App;
