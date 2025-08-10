import React, { useState } from "react";

const Counter = ({ onAdd }) => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count > 0 ? count - 1 : 0);

  const addNumber = () => {
    if (count > 0) {
      onAdd(count);
      setCount(0);
    }
  };

  return (
    <div className="card">
      <h2>Counter</h2>
      <div className="counter-controls">
        <button onClick={decrement}>−</button>
        <span className="count">{count}</span>
        <button onClick={increment}>+</button>
      </div>
      <button className="add-btn" onClick={addNumber}>
        Add to List
      </button>
    </div>
  );
};

export default Counter;
