import { type SubmitEvent, useState } from "react";
import "./AddTimer.css";

type AddTimerProps = {
  onAdd: (name: string, duration: number) => void;
};

const AddTimer = ({ onAdd }: AddTimerProps) => {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const enteredName = name.trim();
    const enteredDuration = duration.trim();

    if (enteredName === "" || enteredDuration === "") {
      setErrorMessage("Both fields are required");
      return;
    }

    const durationNumber = Number(enteredDuration);
    if (isNaN(durationNumber) || durationNumber <= 0) {
      setErrorMessage("Must be greater than 0");
      return;
    }

    setErrorMessage("");

    onAdd(enteredName, durationNumber);

    setName("");
    setDuration("");
  };

  return (
    <>
      <div className="formContainer">
        <form onSubmit={handleSubmit}>
          <div className="formGroup">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
              }}
            />
          </div>

          <div className="formGroup">
            <label htmlFor="duration">Duration</label>
            <input
              type="number"
              id="duration"
              value={duration}
              onChange={(event) => {
                setDuration(event.target.value);
              }}
            />
          </div>

          <p style={{ color: "red" }}>{errorMessage}</p>

          <div className="formBtn">
            <button type="submit">Add Timer</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddTimer;
