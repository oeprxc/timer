type TimerProps = {
  name: string;
   remaining: number;
};

const Timer = ({ name, remaining }: TimerProps) => {
  return (
    <>
      <h3>{name}</h3>
      <p> {remaining === 0 ? "Done" : remaining}</p>
    </>
  );
};

export default Timer;
