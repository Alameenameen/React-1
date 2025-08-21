import React, { useState, useEffect } from "react";

export default function LifecycleDemo() {
  const [count, setCount] = useState(0);

  // Mount
  useEffect(() => {
    console.log("✅ Component Mounted");

    return () => {
      console.log("❌ Component Unmounted");
    };
  }, []);

  // Update
  useEffect(() => {
    if (count > 0) {
      console.log("🔄 Component Updated: count = " + count);
    }
  }, [count]);

  return (
    <div>
      <h2>Lifecycle Demo: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
