import React from "react";

const ListView = ({ numbers, onSortToggle, sortOrder, onRemove, onReset }) => {
  return (
    <div className="card">
      <div className="list-header">
        <h2>Numbers List</h2>
        <div>
          <button className="reset-btn" onClick={onReset}>Reset</button>
          <button className="sort-btn" onClick={onSortToggle}>
            Sort ({sortOrder})
          </button>
        </div>
      </div>
      <ul className="number-list">
  {numbers.map((num, idx) => (
    <li key={idx}>
      <span><span className="num">{num}</span>
      <span className="idx"> #{idx + 1}</span></span>
      <button className="remove-btn" onClick={() => onRemove(num)}>✕</button>
    </li>
  ))}
</ul>

      <div className="total">Total numbers: {numbers.length}</div>
    </div>
  );
};

export default ListView;
