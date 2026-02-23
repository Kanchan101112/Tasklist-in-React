import { useState, useEffect } from "react";

const StopWatch = () => {
  const [time, setTime] = useState(0);
  const [intervalId, setIntervalId] = useState(null);

  useEffect(() => {
    console.log("Watch Mounted");

    const id = setInterval(() => {
      console.log("Update");
      setTime((prev) => prev + 1);
    }, 1000);

    setIntervalId(id);

    return () => {
      console.log("Unmounting Watch");
      clearInterval(id);
    };
  }, []);

  const onPause = () => {
    clearInterval(intervalId);
    setIntervalId(null);
  };

  const onResume = () => {
    if (!intervalId) {
      const id = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);

      setIntervalId(id);
    }
  };

  return (
    <div>
      <h3>{time}</h3>
      {!!intervalId && <button onClick={onPause}>Pause</button>}
      {!intervalId && <button onClick={onResume}>Resume</button>}
    </div>
  );
};

export default StopWatch;
