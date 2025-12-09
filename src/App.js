import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [digits, setDigits] = useState([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);

  const [dragIndex, setDragIndex] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(null);

  // When dragging starts
  const handleDragStart = (index) => {
    setDragIndex(index);
  };

  // When dragging over a cell
  const handleDragOver = (e, index) => {
    e.preventDefault(); // Required for drop
    setHoverIndex(index);
  };

  // When dropped
  const handleDrop = (index) => {
    if (dragIndex === null) return;

    const newArr = [...digits];
    const draggedItem = newArr[dragIndex];

    newArr.splice(dragIndex, 1);      // remove the item
    newArr.splice(index, 0, draggedItem); // insert at new index (shift behavior)

    setDigits(newArr);
    setDragIndex(null);
    setHoverIndex(null);
  };

  return (
    <div className="container">
      <h1>Drag & Drop Digits</h1>
      <p>Drag the boxes to reorder the digits 0–9.</p>

      <div className="grid">
        {digits.map((num, index) => (
          <div
            key={num}
            className={`cell 
              ${index === hoverIndex ? "hover" : ""}
              ${index === dragIndex ? "dragging" : ""}
            `}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={() => handleDrop(index)}
          >
            {num}
          </div>
        ))}
      </div>
      <p className="tip">
        Tip: Try reordering to make <code>0123456789</code> or reverse it!
      </p>
    </div>
  );
}
