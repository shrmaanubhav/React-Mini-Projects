import React, { useState, useEffect, useRef } from "react";
import "./App.css";

export default function Stopwatch() {
  const [time, setTime] = useState(0); 
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10); 
      }, 10); 
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const formatTime = (t) => {
    const minutes = String(Math.floor(t / 60000)).padStart(2, "0");
    const seconds = String(Math.floor((t % 60000) / 1000)).padStart(2, "0");
    const milliseconds = String(Math.floor((t % 1000) / 10)).padStart(2, "0");
    return `${minutes}:${seconds}:${milliseconds}`;
  };

  const reset = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <div className="stopwatch-container">
      <h1 className="stopwatch-title">Stopwatch</h1>
      <div className="time-display">{formatTime(time)}</div>
      <div className="button-group">
        <button onClick={() => setIsRunning(true)}>Start</button>
        <button onClick={() => setIsRunning(false)}>Stop</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
