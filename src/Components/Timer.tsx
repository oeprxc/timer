type TimerProps = {
  name: string;
  remaining: number;
};

const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

const Timer = ({ name, remaining }: TimerProps) => {
  return (
    <>
      <h3 style={{ overflowWrap: "anywhere", wordBreak: "break-word" }}>
        {name}
      </h3>
      <p> {remaining === 0 ? "Done" : formatTime(Math.ceil(remaining))}</p>
    </>
  );
};

export default Timer;
