import React, { useState } from "react";

const Count = () => {
  const [count, setCount] = useState(0);
  const handleCount = () => {
    setCount(count + 1);
    if (count >= 10) {
      setCount(0);
      console.log("count 10");
    }
  };
  const decrease = () => {
    setCount(count - 1);
    if (count <= -10) {
      setCount(0);
    }
  };
  const reset = () => {
    setCount(0);
  };
  return (
    <div>
      {count}
      <button onClick={() => handleCount()}>Increament</button>
      <p>This is a decreament button</p>
      <button onClick={() => decrease()}>Decreament</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
};

export default Count;
