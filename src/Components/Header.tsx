import type { ReactNode } from "react";
import "./Header.css";

type HeaderProps = {
  isRunning: boolean;
  onToggle: () => void;
  children: ReactNode;
};

const Header = ({ isRunning, onToggle, children }: HeaderProps) => {
  return (
    <>
      <header>
        <div className="header">
          <h1>{children}</h1>
          <button
            onClick={onToggle}
            className={isRunning ? "btnStop" : "btnStart"}
          >
            {isRunning ? "Stop Timers" : "Start Timers"}
          </button>
        </div>
      </header>
    </>
  );
};

export default Header;
