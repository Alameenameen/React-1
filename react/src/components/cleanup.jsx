import { useEffect, useState } from "react";

function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("✅ Timer started...");

    const timer = setInterval(() => {
      setCount((prev) => prev + 1); // update state
    }, 1000);

    // cleanup function (runs on unmount)
    return () => {
      console.log("🛑 Timer cleaned up");
      clearInterval(timer);
    };
  }, []); // run once on mount

  return (
    <div>
      <h2>Timer: {count}</h2>
    </div>
  );
}

export default Timer;
