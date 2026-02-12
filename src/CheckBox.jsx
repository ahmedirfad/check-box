import React, { useState } from "react";

function CheckBox() {
  const list = [
    { id: 1, value: "DSA" },
    { id: 2, value: "JAVA" },
    { id: 3, value: "REACT" },
    { id: 4, value: "C++" },
    { id: 5, value: "GATE" }
  ];

  const [show, setShow] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  const handleChange = (id) => {
    setSelectedIds(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)   // uncheck → remove
        : [...prev, id]                      // check → add at end
    );
  };

  return (
    <div>
      <button onClick={() => setShow(!show)}>Select Options</button>

      {show &&
        list.map(item => (
            
          <li key={item.id}>
            <input
              type="checkbox"
              checked={selectedIds.includes(item.id)}
              onChange={() => handleChange(item.id)}
            />
            {item.value}
          </li>
        ))}

      <h3>Selected Items:</h3>
      <ul>
        {selectedIds.map(id => {
          const item = list.find(item => item.id === id);
          return <li key={id}>{item.value}</li>;
        })}
      </ul>
    </div>
  );
}

export default CheckBox;