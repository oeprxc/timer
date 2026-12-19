import Header from "./Components/Header.tsx";
import AddTimer from "./Components/AddTimer.tsx";
import { useState } from "react";
import Timers from "./Components/Timers.tsx";

export type Timer = {
  id: string;
  name: string;
  duration: number;
};

const App = () => {
  const [timers, setTimers] = useState<Timer[]>([]);

  const [isRunning, setIsRuning] = useState(false)

  const onToggle = () => {
   setIsRuning((prev) => !prev)
  };

  const handleAddTimer = (name: string, duration: number) => {
    const newTimer: Timer = {
      id: crypto.randomUUID(),
      name: name,
      duration: duration,
    };
    setTimers((prevTimers) => [...prevTimers, newTimer]);
  };

  return (
    <>
      <Header isRunning={isRunning} onToggle={onToggle}>
        ReactTimer
      </Header>

      <div className="container">
        <div className="appMain">
          <AddTimer onAdd={handleAddTimer} />

          <Timers timers={timers} />
        </div>
      </div>
    </>
  );
};
export default App;
