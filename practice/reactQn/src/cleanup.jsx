import React from "react";
import { useState, useEffect } from "react";

export default function Cleanup() {
  const [state, setState] = useState(0);

  useEffect(() => {
    let timer = setInterval(() => {
      console.log("started");
      setState((prev) => prev + 1);
    }, 1000);

    return () => {
      console.log("stopped");
      clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <h2>timer</h2>
      <button onClick={() => setState(0)}>reset</button>
      <p>{state}</p>
    </div>
  );
}
