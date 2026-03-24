import React from "react";
import { useState, useEffect } from "react";

function StopWatch() {

  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {

    let interval;

    if (running) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);

  }, [running]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#ffffff"
      }}>

      <div
        style={{
          background: "yellow",
          padding: 30,
          borderRadius: 10,
          boxShadow: "0 0 10px gray",
          textAlign: "center"
        }}>

        <h2>Stopwatch</h2>
        <h1 style={{ fontSize: 50 }}>{time}</h1>

        <div style={{ marginTop: 20}}>

          <button
            onClick={() => setRunning(true)}
            style={{ margin: 5, padding: 10,color:"green" }}
          >Start</button>

          <button
            onClick={() => setRunning(false)}
            style={{ margin: 5, padding: 10 ,color:"red"}}
          >Stop</button>

          <button
            onClick={() => {
              setTime(0);
              setRunning(false);
            }}
            style={{ margin: 5, padding: 10 ,color:"blue"}}
          >Reset</button>

        </div>

      </div>

    </div>
  );
}

export default StopWatch;