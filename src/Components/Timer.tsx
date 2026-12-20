type TimerProps = {
  name: string;
   remaining: number;
};

const Timer = ({ name, remaining }: TimerProps) => {
  return (
    <>
      <h1>{name}</h1>
      <p>{remaining}</p>
    </>
  );
};

export default Timer;
