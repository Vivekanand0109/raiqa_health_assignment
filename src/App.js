import React, { useState } from "react";
import Counter from "./Counter";
import ListView from "./ListView";
import "./App.css";

function App() {
  const [numbers, setNumbers] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");

  const handleAdd = (num) => {
    setNumbers((prev) => (prev.includes(num) ? prev : [...prev, num]));
  };

  const toggleSort = () => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newOrder);
    setNumbers((prev) =>
      [...prev].sort((a, b) => (newOrder === "asc" ? a - b : b - a))
    );
  };

  const handleRemove = (num) => {
    setNumbers((prev) => prev.filter((n) => n !== num));
  };

  const handleReset = () => {
    setNumbers([]);
  };

  return (
    <div className="app">
      <h1>Counter & List App</h1>
      <Counter onAdd={handleAdd} />
      <ListView
        numbers={[...numbers].sort((a, b) =>
          sortOrder === "asc" ? a - b : b - a
        )}
        onSortToggle={toggleSort}
        sortOrder={sortOrder}
        onRemove={handleRemove}
        onReset={handleReset}
      />
    </div>
  );
}

export default App;
