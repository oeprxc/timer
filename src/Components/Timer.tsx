type TimerProps = {
  name: string;
  duration: number;
};

const Timer = ({ name, duration }: TimerProps) => {
  return (
    <>
      <h1>{name}</h1>
      <p>{duration}</p>
    </>
  );
};

export default Timer;
